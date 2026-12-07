# SUNVERA SOLAR — Deployment, Configuration & SEO Audit Guide

## 1. Before Launch: Replace Editable Placeholders

Centralized brand details, contact channels, social profiles, and placeholder legal identifiers live in `/src/config/siteConfig.ts`:

1. **Company Identity & Legal Name**: Update `SITE_CONFIG.brand.legalName` and set `hasVerifiedPhysicalOffice: true` once you add your registered corporate address.
2. **Contact Information**: Update `VITE_CONTACT_PHONE`, `VITE_WHATSAPP_NUMBER`, and `VITE_CONTACT_EMAIL` in `.env` (or directly in `src/config/siteConfig.ts`).
3. **Sample Projects & Testimonials**: Replace clearly labelled sample entries in `/src/data/projects.ts` with verified completed installations and genuine customer reviews.
4. **Blog & Subsidy Verification**: Review the `verificationChecklist` in each article inside `/src/data/blogArticles.ts` against official MNRE (`https://mnre.gov.in`), PM Surya Ghar (`https://pmsuryaghar.gov.in`), and state DISCOM portals prior to publishing.

## 2. Environment Variables

Copy `.env.example` to `.env` and populate values as needed:

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `APP_URL` | Server | Canonical base URL for `sitemap.xml`, `robots.txt`, `llms.txt`, canonical tags, and Schema.org JSON-LD. |
| `PORT` | Server | HTTP port (default `3000`). |
| `ENQUIRY_WEBHOOK_URL` | Server | Optional public `https://` webhook URL (CRM, Zapier, Make, or email service endpoint) that receives validated `POST /api/enquiries` submissions. |
| `ENQUIRY_WEBHOOK_SECRET` | Server | Optional secret sent in the `X-Sunvera-Webhook-Secret` header for webhook authentication. |
| `ENQUIRY_RECIPIENT_EMAIL` / `SMTP_*` | Server | Optional SMTP parameters when connecting a transactional mailer (e.g., Nodemailer, SES, Resend) inside `server.ts`. |
| `VITE_GA4_MEASUREMENT_ID` | Client | Optional Google Analytics 4 ID (`G-XXXXXXXXXX`). |
| `VITE_GTM_ID` | Client | Optional Google Tag Manager container ID (`GTM-XXXXXXX`). |
| `VITE_GSC_VERIFICATION` | Client | Optional Google Search Console verification meta content token. |
| `VITE_CONTACT_PHONE` / `VITE_WHATSAPP_NUMBER` / `VITE_CONTACT_EMAIL` | Client | Optional public contact overrides. |

## 3. Running Locally & Production Deployment

```bash
# Install dependencies
npm install

# Run unit tests (calculator, validation, SEO/GEO)
npx --yes tsx --test src/utils/solarCalculator.test.ts src/utils/validation.test.ts src/utils/seo.test.ts

# Development server (Express + Vite middleware on port 3000)
npm run dev

# Production build
npm run build

# Start production server
NODE_ENV=production npm start
```

### HTTPS & Reverse Proxy Checklist

- Deploy behind HTTPS (Cloud Run, Nginx, Cloudflare, or managed Node hosting) with HTTP-to-HTTPS redirect and HSTS enabled at the edge.
- Set `APP_URL="https://your-production-domain.com"` so `/sitemap.xml`, `/robots.txt`, `/llms.txt`, canonical URLs, and OpenGraph images resolve to your live HTTPS origin.
- Submit `https://your-production-domain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## 4. Technical SEO, GEO & Security Safeguards Included

- **Server-Injected Route Metadata**: Every route receives unique `<title>`, `<meta name="description">`, canonical `<link>`, OpenGraph, Twitter Card, and Schema.org JSON-LD (`Organization`, `WebSite`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`, `WebApplication`) in the initial HTML response.
- **Crawler & AI Discoverability**: Dynamic `/sitemap.xml`, `/robots.txt`, `/llms.txt`, HTML `/sitemap`, and proper HTTP `404` status + `noindex, follow` on unknown URLs.
- **Lead Form Protections**: Strict server-side field validation, length caps, honeypot spam trap, bot speed check, per-IP rate limiting, and HTTPS public-host SSRF validation on `ENQUIRY_WEBHOOK_URL`.
