import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHeadHtmlForRoute,
  generateLlmsTxt,
  generateRobotsTxt,
  generateXmlSitemap,
  getAllStaticRoutes,
  resolveRouteMeta,
} from './seo';

test('generates XML sitemap containing all 20 core/service pages and 10 blog articles', () => {
  const routes = getAllStaticRoutes();
  assert.ok(routes.length >= 30, `Expected at least 30 routes, got ${routes.length}`);

  const xml = generateXmlSitemap('https://sunverasolar.example');
  assert.ok(xml.includes('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<loc>https://sunverasolar.example</loc>'));
  assert.ok(xml.includes('<loc>https://sunverasolar.example/services/residential-solar</loc>'));
  assert.ok(xml.includes('<loc>https://sunverasolar.example/services/government-subsidy</loc>'));
  assert.ok(xml.includes('<loc>https://sunverasolar.example/blog/pm-surya-ghar-solar-subsidy-guide-india</loc>'));
});

test('generates robots.txt and llms.txt with canonical URLs and AI crawler access', () => {
  const robots = generateRobotsTxt('https://sunverasolar.example');
  assert.ok(robots.includes('User-agent: OAI-SearchBot'));
  assert.ok(robots.includes('Sitemap: https://sunverasolar.example/sitemap.xml'));

  const llms = generateLlmsTxt('https://sunverasolar.example');
  assert.ok(llms.includes('# SUNVERA SOLAR'));
  assert.ok(llms.includes('PM Surya Ghar'));
});

test('resolves unique route metadata, JSON-LD, and safe 404 escaping', () => {
  const serviceMeta = resolveRouteMeta('/services/commercial-solar', 'https://sunverasolar.example');
  assert.ok(serviceMeta.title.includes('Commercial Solar'));
  assert.ok(serviceMeta.jsonLd.some((s) => s['@type'] === 'Service'));

  const notFoundHead = buildHeadHtmlForRoute('/unknown"><script>alert(1)</script>', 'https://sunverasolar.example');
  assert.ok(notFoundHead.includes('noindex, follow'));
  assert.equal(notFoundHead.includes('<script>alert(1)</script>'), false);

  for (const route of getAllStaticRoutes()) {
    const meta = resolveRouteMeta(route.path, 'https://sunverasolar.example');
    const occurrences = meta.title.split('SUNVERA SOLAR').length - 1;
    assert.equal(occurrences, 1, `Duplicate brand name in title for ${route.path}: ${meta.title}`);
  }
});
