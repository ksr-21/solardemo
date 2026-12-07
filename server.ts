import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import {
  buildHeadHtmlForRoute,
  generateLlmsTxt,
  generateRobotsTxt,
  generateXmlSitemap,
  normalizeBaseUrl,
  resolveRouteMeta,
} from './src/utils/seo';
import { isSafeWebhookUrl, validateEnquiryPayload } from './src/utils/validation';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

interface StoredEnquiry {
  referenceId: string;
  receivedAt: string;
  forwarded: boolean;
  payload: NonNullable<ReturnType<typeof validateEnquiryPayload>['sanitized']>;
}

// Bounded in-memory log for preview/development verification (never exposed publicly)
const recentEnquiries: StoredEnquiry[] = [];

// Lightweight per-IP sliding window rate limiter for POST /api/enquiries
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMaxRequests = 12;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter((ts) => now - ts < rateLimitWindowMs);
  if (timestamps.length >= rateLimitMaxRequests) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL && process.env.APP_URL.trim() && process.env.APP_URL !== 'MY_APP_URL') {
    return normalizeBaseUrl(process.env.APP_URL);
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'http';
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host') || `localhost:${PORT}`;
  return normalizeBaseUrl(`${proto}://${host}`);
}

function injectHeadIntoHtml(templateHtml: string, headHtml: string): string {
  const startMarker = '<!--SSR_HEAD_START-->';
  const endMarker = '<!--SSR_HEAD_END-->';
  const startIdx = templateHtml.indexOf(startMarker);
  const endIdx = templateHtml.indexOf(endMarker);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return (
      templateHtml.slice(0, startIdx + startMarker.length) +
      '\n    ' +
      headHtml +
      '\n    ' +
      templateHtml.slice(endIdx)
    );
  }
  return templateHtml.replace('</head>', `${headHtml}\n  </head>`);
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (preserve iframe embeddability for preview environments)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('X-DNS-Prefetch-Control', 'on');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'SUNVERA SOLAR Web Application',
      webhookConfigured: Boolean(process.env.ENQUIRY_WEBHOOK_URL && isSafeWebhookUrl(process.env.ENQUIRY_WEBHOOK_URL)),
    });
  });

  // Lead generation & enquiry submission endpoint
  app.post('/api/enquiries', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many enquiry requests from this address. Please wait a few minutes or contact us by phone.',
      });
      return;
    }

    const validation = validateEnquiryPayload(req.body ?? {}, { checkTiming: true });
    if (validation.isSuspectedSpam) {
      res.status(400).json({
        ok: false,
        message: validation.errors.form || 'Unable to process enquiry submission.',
      });
      return;
    }

    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `SV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    const webhookUrl = (process.env.ENQUIRY_WEBHOOK_URL || '').trim();
    let forwarded = false;

    if (webhookUrl) {
      if (!isSafeWebhookUrl(webhookUrl)) {
        console.error('[SUNVERA SOLAR] Ignored unsafe ENQUIRY_WEBHOOK_URL (must be public HTTPS).');
      } else {
        try {
          const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'User-Agent': 'SunveraSolar-EnquiryService/1.0',
          };
          if (process.env.ENQUIRY_WEBHOOK_SECRET) {
            headers['X-Sunvera-Webhook-Secret'] = process.env.ENQUIRY_WEBHOOK_SECRET;
          }
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 6000);
          const upstream = await fetch(webhookUrl, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              referenceId,
              receivedAt: new Date().toISOString(),
              source: 'SUNVERA SOLAR Website',
              enquiry: validation.sanitized,
            }),
            signal: controller.signal,
          });
          clearTimeout(timer);
          forwarded = upstream.ok;
          if (!upstream.ok) {
            console.error(`[SUNVERA SOLAR] Enquiry webhook returned HTTP ${upstream.status}`);
          }
        } catch (err) {
          console.error('[SUNVERA SOLAR] Enquiry webhook forwarding error:', err instanceof Error ? err.message : 'Unknown error');
        }
      }
    }

    recentEnquiries.unshift({
      referenceId,
      receivedAt: new Date().toISOString(),
      forwarded,
      payload: validation.sanitized,
    });
    if (recentEnquiries.length > 100) {
      recentEnquiries.length = 100;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      deliveryMode: forwarded ? 'webhook_forwarded' : 'server_recorded',
      message: forwarded
        ? `Thank you, ${validation.sanitized.fullName}. Your solar enquiry (${referenceId}) has been received and forwarded to our consultation desk.`
        : `Thank you, ${validation.sanitized.fullName}. Your solar enquiry (${referenceId}) has been validated and recorded on our server. Configure ENQUIRY_WEBHOOK_URL or SMTP in .env to forward leads directly to your CRM or inbox.`,
    });
  });

  // Dynamic SEO & GEO endpoints
  app.get('/sitemap.xml', (req, res) => {
    const xml = generateXmlSitemap(getBaseUrl(req));
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  });

  app.get('/robots.txt', (req, res) => {
    const txt = generateRobotsTxt(getBaseUrl(req));
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(txt);
  });

  app.get('/llms.txt', (req, res) => {
    const txt = generateLlmsTxt(getBaseUrl(req));
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(txt);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET' || req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const pathname = req.path;
        const baseUrl = getBaseUrl(req);
        const routeMeta = resolveRouteMeta(pathname, baseUrl);
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = injectHeadIntoHtml(template, buildHeadHtmlForRoute(pathname, baseUrl));
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res
          .status(routeMeta.noindex ? 404 : 200)
          .setHeader('Content-Type', 'text/html; charset=utf-8')
          .end(html);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
      })
    );

    const distHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
    app.use((req, res, next) => {
      if (req.method !== 'GET' || req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      const pathname = req.path;
      const baseUrl = getBaseUrl(req);
      const routeMeta = resolveRouteMeta(pathname, baseUrl);
      const html = injectHeadIntoHtml(distHtml, buildHeadHtmlForRoute(pathname, baseUrl));
      res
        .status(routeMeta.noindex ? 404 : 200)
        .setHeader('Content-Type', 'text/html; charset=utf-8')
        .end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SUNVERA SOLAR] Server running on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

createServer().catch((err) => {
  console.error('[SUNVERA SOLAR] Fatal startup error:', err);
  process.exit(1);
});
