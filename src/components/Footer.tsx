import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from './RouterContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { SOLAR_SERVICES } from '../data/services';
import { trackPhoneClick } from '../utils/analytics';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#112419] text-[#E6EAE6] border-t border-[#C6A15B]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/12">
          {/* Column 1: Company Overview */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <Link
                to="/"
                className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-white"
              >
                {SITE_CONFIG.brand.name}
              </Link>
              <p className="text-sm text-[#C6A15B] mt-1">{SITE_CONFIG.brand.tagline}</p>
            </div>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {SITE_CONFIG.brand.shortDescription}
            </p>
            <div className="space-y-2.5 text-sm text-white/80 pt-1">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                  onClick={() => trackPhoneClick('footer')}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-white/70">{SITE_CONFIG.contact.officeAddressPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects & Portfolio
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-white transition-colors">
                  Solar Savings Calculator
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog & Knowledge Centre
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Free Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: All 10 Solar Services */}
          <div className="lg:col-span-3">
            <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-white mb-4">
              Solar Solutions
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              {SOLAR_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={service.path} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Service Coverage & Social */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-white mb-3">
                Service Coverage
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Primary coverage across India ({SITE_CONFIG.serviceCoverage.indiaRegions.slice(0, 8).join(', ')} and pan-India consultations). International solar enquiries welcome.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-white mb-3">
                Connect
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/75">
                {SITE_CONFIG.social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <p className="text-xs text-white/50 mt-2">
                Update social profile URLs and credentials in siteConfig.ts before launch.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {currentYear} {SITE_CONFIG.brand.name}. All rights reserved. Placeholder brand identity configurable prior to launch.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              XML Sitemap
            </a>
            <a href="/llms.txt" className="hover:text-white transition-colors">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
