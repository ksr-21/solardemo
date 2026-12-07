import { SITE_CONFIG } from '../config/siteConfig';
import { SOLAR_SERVICES } from '../data/services';
import { BLOG_ARTICLES } from '../data/blogArticles';
import { FAQ_ITEMS } from '../data/faqs';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  image?: string;
  noindex?: boolean;
  breadcrumbs: { name: string; path: string }[];
  jsonLd: Record<string, unknown>[];
}

export function normalizeBaseUrl(rawUrl?: string): string {
  const fallback = 'https://www.sunverasolar.example';
  if (!rawUrl || !rawUrl.trim()) return fallback;
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(trimmed)) return fallback;
  return trimmed;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export function buildOrganizationSchema(baseUrl: string): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brand.name,
    url: baseUrl,
    description: SITE_CONFIG.brand.shortDescription,
    slogan: SITE_CONFIG.brand.tagline,
    areaServed: [
      { '@type': 'Country', name: 'India' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE_CONFIG.contact.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  };
  return schema;
}

export function buildWebSiteSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brand.name,
    url: baseUrl,
    description: SITE_CONFIG.brand.shortDescription,
    inLanguage: 'en-IN',
  };
}

export function buildBreadcrumbSchema(
  baseUrl: string,
  crumbs: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${baseUrl}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
}

export function getAllStaticRoutes(): { path: string; label: string; priority: string; changefreq: string }[] {
  const core = [
    { path: '/', label: 'Home', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', label: 'About Us', priority: '0.8', changefreq: 'monthly' },
    { path: '/projects', label: 'Solar Projects & Portfolio', priority: '0.8', changefreq: 'monthly' },
    { path: '/calculator', label: 'Solar Savings Calculator', priority: '0.9', changefreq: 'monthly' },
    { path: '/blog', label: 'Blog & Knowledge Centre', priority: '0.9', changefreq: 'weekly' },
    { path: '/faq', label: 'Frequently Asked Questions', priority: '0.8', changefreq: 'monthly' },
    { path: '/contact', label: 'Contact Us & Free Quote', priority: '0.9', changefreq: 'monthly' },
    { path: '/privacy-policy', label: 'Privacy Policy', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms-and-conditions', label: 'Terms and Conditions', priority: '0.4', changefreq: 'yearly' },
    { path: '/sitemap', label: 'HTML Sitemap', priority: '0.5', changefreq: 'monthly' },
  ];

  const services = SOLAR_SERVICES.map((s) => ({
    path: s.path,
    label: s.title,
    priority: '0.9',
    changefreq: 'monthly',
  }));

  const articles = BLOG_ARTICLES.map((a) => ({
    path: a.path,
    label: a.title,
    priority: '0.7',
    changefreq: 'monthly',
  }));

  return [...core, ...services, ...articles];
}

export function resolveRouteMeta(rawPathname: string, rawBaseUrl?: string): RouteMeta {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const pathname = rawPathname === '/' ? '/' : rawPathname.replace(/\/+$/, '');
  const orgSchema = buildOrganizationSchema(baseUrl);

  if (pathname === '/') {
    const crumbs = [{ name: 'Home', path: '/' }];
    return {
      path: '/',
      title: 'SUNVERA SOLAR — Powering a Brighter Tomorrow | Solar Energy Solutions in India',
      description:
        'Discover reliable residential, commercial, and industrial solar energy solutions across India with SUNVERA SOLAR. Explore on-grid, off-grid, hybrid systems, subsidy guidance, and solar savings estimates.',
      ogType: 'website',
      image: SITE_CONFIG.seoDefaults.defaultImage,
      breadcrumbs: crumbs,
      jsonLd: [
        orgSchema,
        buildWebSiteSchema(baseUrl),
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.filter((f) => f.featuredOnHome).map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    };
  }

  // Service pages
  const matchedService = SOLAR_SERVICES.find((s) => s.path === pathname);
  if (matchedService) {
    const crumbs = [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/#solutions' },
      { name: matchedService.title, path: matchedService.path },
    ];
    return {
      path: matchedService.path,
      title: `${matchedService.seo.title}${SITE_CONFIG.seoDefaults.titleSuffix}`,
      description: matchedService.seo.description,
      ogType: 'website',
      image: matchedService.image,
      breadcrumbs: crumbs,
      jsonLd: [
        orgSchema,
        buildBreadcrumbSchema(baseUrl, crumbs),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: matchedService.title,
          serviceType: matchedService.title,
          description: matchedService.seo.description,
          provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.brand.name,
            url: baseUrl,
          },
          areaServed: { '@type': 'Country', name: 'India' },
          url: `${baseUrl}${matchedService.path}`,
        },
        ...(matchedService.faqs.length > 0
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: matchedService.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ]
          : []),
      ],
    };
  }

  // Blog articles
  const matchedArticle = BLOG_ARTICLES.find((a) => a.path === pathname);
  if (matchedArticle) {
    const crumbs = [
      { name: 'Home', path: '/' },
      { name: 'Blog & Knowledge Centre', path: '/blog' },
      { name: matchedArticle.title, path: matchedArticle.path },
    ];
    return {
      path: matchedArticle.path,
      title: `${matchedArticle.seo.title}${SITE_CONFIG.seoDefaults.titleSuffix}`,
      description: matchedArticle.seo.description,
      ogType: 'article',
      image: matchedArticle.image,
      breadcrumbs: crumbs,
      jsonLd: [
        orgSchema,
        buildBreadcrumbSchema(baseUrl, crumbs),
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: matchedArticle.title,
          description: matchedArticle.seo.description,
          datePublished: matchedArticle.publishedDate,
          dateModified: matchedArticle.updatedDate,
          image: `${baseUrl}${matchedArticle.image}`,
          author: {
            '@type': 'Organization',
            name: SITE_CONFIG.editorialAuthor.name,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.brand.name,
            url: baseUrl,
          },
          mainEntityOfPage: `${baseUrl}${matchedArticle.path}`,
        },
      ],
    };
  }

  // Static pages
  const staticPages: Record<
    string,
    { title: string; description: string; crumbLabel: string; extraSchema?: Record<string, unknown>[] }
  > = {
    '/about': {
      title: 'About Us — Engineering-First Solar Energy in India',
      description:
        'Learn about SUNVERA SOLAR’s mission, engineering philosophy, transparent solar consultation approach, and nationwide India + international readiness.',
      crumbLabel: 'About Us',
    },
    '/projects': {
      title: 'Solar Projects & Portfolio — Residential, Commercial & Industrial Concepts',
      description:
        'Explore SUNVERA SOLAR’s clearly labelled sample solar project concepts across residential rooftops, commercial campuses, and industrial manufacturing plants.',
      crumbLabel: 'Projects',
    },
    '/calculator': {
      title: 'Solar Savings Calculator India — Estimate Capacity, Savings & Payback',
      description:
        'Calculate indicative rooftop solar capacity (kW), monthly generation, bill savings, and payback period across Indian regions and international currencies.',
      crumbLabel: 'Solar Savings Calculator',
      extraSchema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'SUNVERA SOLAR Savings Calculator',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          description:
            'Interactive solar capacity, monthly electricity savings, indicative cost, and payback estimator for India and international markets.',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        },
      ],
    },
    '/blog': {
      title: 'Solar Energy Blog & Knowledge Centre — Guides for India',
      description:
        'Read authoritative, research-backed guides on rooftop solar costs, PM Surya Ghar subsidies, net metering, Mono-PERC vs TOPCon, and industrial solar in India.',
      crumbLabel: 'Blog & Knowledge Centre',
    },
    '/faq': {
      title: 'Solar Energy Frequently Asked Questions (FAQ) — India',
      description:
        'Clear answers on solar installation costs, on-grid vs off-grid vs hybrid systems, panel lifespan, maintenance, warranties, and PM Surya Ghar subsidies in India.',
      crumbLabel: 'Frequently Asked Questions',
      extraSchema: [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    },
    '/contact': {
      title: 'Contact Us — Get a Free Solar Consultation & Quote',
      description:
        'Request a free solar consultation, residential or commercial quotation, or international solar enquiry with SUNVERA SOLAR.',
      crumbLabel: 'Contact Us',
    },
    '/privacy-policy': {
      title: 'Privacy Policy',
      description:
        'Understand how SUNVERA SOLAR collects, processes, and safeguards enquiry information submitted via our website.',
      crumbLabel: 'Privacy Policy',
    },
    '/terms-and-conditions': {
      title: 'Terms and Conditions',
      description:
        'Review SUNVERA SOLAR website usage terms, indicative calculator disclaimers, and solar quotation guidelines.',
      crumbLabel: 'Terms and Conditions',
    },
    '/sitemap': {
      title: 'Website Sitemap',
      description:
        'Navigate all SUNVERA SOLAR service pages, solar calculator, portfolio, knowledge centre articles, and policy pages.',
      crumbLabel: 'Sitemap',
    },
  };

  const page = staticPages[pathname];
  if (page) {
    const crumbs = [
      { name: 'Home', path: '/' },
      { name: page.crumbLabel, path: pathname },
    ];
    return {
      path: pathname,
      title: `${page.title}${SITE_CONFIG.seoDefaults.titleSuffix}`,
      description: page.description,
      ogType: 'website',
      image: SITE_CONFIG.seoDefaults.defaultImage,
      breadcrumbs: crumbs,
      jsonLd: [orgSchema, buildBreadcrumbSchema(baseUrl, crumbs), ...(page.extraSchema ?? [])],
    };
  }

  // 404 fallback
  return {
    path: pathname,
    title: `Page Not Found (404)${SITE_CONFIG.seoDefaults.titleSuffix}`,
    description: 'The requested SUNVERA SOLAR page could not be found. Browse our solar solutions or sitemap.',
    ogType: 'website',
    image: SITE_CONFIG.seoDefaults.defaultImage,
    noindex: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: '404 Not Found', path: pathname },
    ],
    jsonLd: [orgSchema],
  };
}

export function buildHeadHtmlForRoute(pathname: string, rawBaseUrl?: string): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const meta = resolveRouteMeta(pathname, baseUrl);
  const canonicalUrl = `${baseUrl}${meta.path === '/' ? '' : meta.path}`;
  const ogImageUrl = `${baseUrl}${meta.image || SITE_CONFIG.seoDefaults.defaultImage}`;

  const jsonLdScripts = meta.jsonLd
    .map((schema) => `<script type="application/ld+json">${safeJsonLdStringify(schema)}</script>`)
    .join('\n    ');

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_CONFIG.brand.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    jsonLdScripts,
  ].join('\n    ');
}

export function generateXmlSitemap(rawBaseUrl?: string): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const today = new Date().toISOString().slice(0, 10);
  const routes = getAllStaticRoutes();

  const urlsXml = routes
    .map((route) => {
      const loc = `${baseUrl}${route.path === '/' ? '' : route.path}`;
      return [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
}

export function generateRobotsTxt(rawBaseUrl?: string): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  return [
    '# SUNVERA SOLAR — Robots Directives',
    '# Permits legitimate search engines and AI search crawlers to index public pages.',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

export function generateLlmsTxt(rawBaseUrl?: string): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const serviceLines = SOLAR_SERVICES.map(
    (s) => `- [${s.title}](${baseUrl}${s.path}): ${s.summary}`
  ).join('\n');
  const articleLines = BLOG_ARTICLES.map(
    (a) => `- [${a.title}](${baseUrl}${a.path}) (Updated ${a.updatedDate}): ${a.excerpt}`
  ).join('\n');

  return [
    `# ${SITE_CONFIG.brand.name}`,
    '',
    `> ${SITE_CONFIG.brand.tagline} ${SITE_CONFIG.brand.shortDescription}`,
    '',
    '## Entity Summary',
    `- Brand Name: ${SITE_CONFIG.brand.name}`,
    `- Industry: ${SITE_CONFIG.brand.industry}`,
    `- Primary Market: ${SITE_CONFIG.brand.primaryMarket}`,
    `- Secondary Market: ${SITE_CONFIG.brand.secondaryMarket}`,
    `- Website: ${baseUrl}`,
    `- Note: Optional discovery aid for AI systems. Company credentials, office addresses, and government subsidy slabs should be verified against live official sources.`,
    '',
    '## Core Solar Services',
    serviceLines,
    '',
    '## Tools & Resources',
    `- [Solar Savings Calculator](${baseUrl}/calculator): Interactive capacity, monthly generation, savings, indicative cost, and payback estimator (INR, USD, EUR, AED).`,
    `- [Solar Projects & Portfolio](${baseUrl}/projects): Clearly labelled sample residential, commercial, and industrial project concepts.`,
    `- [Frequently Asked Questions](${baseUrl}/faq): Direct factual answers on solar costs, system types, net metering, maintenance, and PM Surya Ghar subsidies.`,
    `- [Contact & Consultation](${baseUrl}/contact): Request a free solar consultation, quotation, or international project discussion.`,
    '',
    '## Educational Knowledge Centre (India Solar Guides)',
    articleLines,
    '',
    '## Verification & Transparency Policy',
    '- Solar calculator figures are indicative estimates and not binding quotations.',
    '- Government subsidy figures (e.g., PM Surya Ghar: Muft Bijli Yojana) must be verified on official government portals (https://pmsuryaghar.gov.in and https://mnre.gov.in).',
    '- Sample projects and sample testimonials are explicitly labelled as placeholders until replaced with verified records.',
    '',
  ].join('\n');
}
