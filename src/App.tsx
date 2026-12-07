/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RouterProvider, useRouter } from './components/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import {
  NotFoundPage,
  PrivacyPolicyPage,
  SitemapPage,
  TermsPage,
} from './pages/LegalAndUtilityPages';
import { getServiceByPath } from './data/services';
import { getBlogBySlug } from './data/blogArticles';

function RouteView() {
  const { pathname } = useRouter();
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (normalized === '/') return <HomePage />;
  if (normalized === '/about') return <AboutPage />;
  if (normalized === '/projects') return <ProjectsPage />;
  if (normalized === '/calculator') return <CalculatorPage />;
  if (normalized === '/blog') return <BlogPage />;
  if (normalized === '/faq') return <FaqPage />;
  if (normalized === '/contact') return <ContactPage />;
  if (normalized === '/privacy-policy') return <PrivacyPolicyPage />;
  if (normalized === '/terms-and-conditions') return <TermsPage />;
  if (normalized === '/sitemap') return <SitemapPage />;

  const matchedService = getServiceByPath(normalized);
  if (matchedService) {
    return <ServiceDetailPage service={matchedService} />;
  }

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    const matchedArticle = getBlogBySlug(slug);
    if (matchedArticle) {
      return <BlogArticlePage article={matchedArticle} />;
    }
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#202720]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#14532D] focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </RouterProvider>
  );
}
