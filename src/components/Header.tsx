import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useRouter } from './RouterContext';
import { SOLAR_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../config/siteConfig';

export function Header() {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const segmentServices = SOLAR_SERVICES.filter((s) => s.category === 'By Customer Segment');
  const architectureServices = SOLAR_SERVICES.filter((s) => s.category === 'By System Architecture');
  const lifecycleServices = SOLAR_SERVICES.filter((s) => s.category === 'Lifecycle & Policy Services');

  const isServiceRoute = pathname.startsWith('/services/');

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#202720]/10 shadow-[0_1px_12px_rgba(20,83,45,0.05)]'
          : 'bg-white border-b border-[#202720]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] lg:h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#14532D] hover:opacity-90 transition-opacity"
          aria-label="SUNVERA SOLAR Home"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="4.5" stroke="#C6A15B" strokeWidth="1.75" />
            <path
              d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.28 5.28L7.05 7.05M16.95 16.95L18.72 18.72M18.72 5.28L16.95 7.05M7.05 16.95L5.28 18.72"
              stroke="#14532D"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-tight text-[#14532D]">
            {SITE_CONFIG.brand.name}
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors cursor-pointer ${
                isServiceRoute || servicesOpen
                  ? 'text-[#14532D]'
                  : 'text-[#202720]/80 hover:text-[#14532D]'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="region"
                aria-label="Solar Solutions Menu"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[760px] bg-white border border-[#202720]/12 shadow-[0_18px_48px_rgba(20,83,45,0.10)] p-7 grid grid-cols-3 gap-7"
              >
                <div>
                  <p className="text-xs font-medium text-[#C6A15B] mb-3.5 pb-2 border-b border-[#202720]/8">
                    By Customer Segment
                  </p>
                  <ul className="space-y-2.5">
                    {segmentServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={service.path}
                          className="block group"
                        >
                          <span className="block text-sm font-medium text-[#202720] group-hover:text-[#14532D] transition-colors">
                            {service.title}
                          </span>
                          <span className="block text-xs text-[#525B52] mt-0.5 leading-snug">
                            {service.shortTitle} engineering & EPC
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#C6A15B] mb-3.5 pb-2 border-b border-[#202720]/8">
                    By System Architecture
                  </p>
                  <ul className="space-y-2.5">
                    {architectureServices.map((service) => (
                      <li key={service.slug}>
                        <Link to={service.path} className="block group">
                          <span className="block text-sm font-medium text-[#202720] group-hover:text-[#14532D] transition-colors">
                            {service.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#C6A15B] mb-3.5 pb-2 border-b border-[#202720]/8">
                    Installation, AMC & Policy
                  </p>
                  <ul className="space-y-2.5">
                    {lifecycleServices.map((service) => (
                      <li key={service.slug}>
                        <Link to={service.path} className="block group">
                          <span className="block text-sm font-medium text-[#202720] group-hover:text-[#14532D] transition-colors">
                            {service.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-4 border-t border-[#202720]/10 space-y-2">
                    <Link
                      to="/calculator"
                      className="block text-sm font-medium text-[#14532D] hover:underline underline-offset-4"
                    >
                      Solar Savings Calculator
                    </Link>
                    <Link
                      to="/faq"
                      className="block text-sm font-medium text-[#202720]/80 hover:text-[#14532D]"
                    >
                      Frequently Asked Questions
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#14532D] ${
              pathname === '/about'
                ? 'text-[#14532D] underline underline-offset-8 decoration-[#C6A15B]'
                : 'text-[#202720]/80'
            }`}
          >
            About Us
          </Link>

          <Link
            to="/projects"
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#14532D] ${
              pathname === '/projects'
                ? 'text-[#14532D] underline underline-offset-8 decoration-[#C6A15B]'
                : 'text-[#202720]/80'
            }`}
          >
            Projects
          </Link>

          <Link
            to="/blog"
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#14532D] ${
              pathname.startsWith('/blog')
                ? 'text-[#14532D] underline underline-offset-8 decoration-[#C6A15B]'
                : 'text-[#202720]/80'
            }`}
          >
            Blog
          </Link>

          <Link
            to="/contact"
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#14532D] ${
              pathname === '/contact'
                ? 'text-[#14532D] underline underline-offset-8 decoration-[#C6A15B]'
                : 'text-[#202720]/80'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact?mode=quotation"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors whitespace-nowrap shrink-0"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#202720] hover:text-[#14532D] border border-[#202720]/12 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-[#202720]/10 max-h-[calc(100vh-68px)] overflow-y-auto px-5 py-6 space-y-5"
        >
          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between py-2.5 text-base font-medium text-[#202720] border-b border-[#202720]/10 cursor-pointer"
            >
              <span>Solar Solutions</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {mobileServicesOpen && (
              <ul className="pl-3 py-3 space-y-2.5 border-b border-[#202720]/10">
                {SOLAR_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={service.path}
                      className="block py-1 text-sm text-[#525B52] hover:text-[#14532D]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col space-y-3 text-base font-medium text-[#202720]">
            <Link to="/calculator" className="py-1.5 hover:text-[#14532D]">
              Solar Savings Calculator
            </Link>
            <Link to="/about" className="py-1.5 hover:text-[#14532D]">
              About Us
            </Link>
            <Link to="/projects" className="py-1.5 hover:text-[#14532D]">
              Projects & Portfolio
            </Link>
            <Link to="/blog" className="py-1.5 hover:text-[#14532D]">
              Blog & Knowledge Centre
            </Link>
            <Link to="/faq" className="py-1.5 hover:text-[#14532D]">
              Frequently Asked Questions
            </Link>
            <Link to="/contact" className="py-1.5 hover:text-[#14532D]">
              Contact Us
            </Link>
          </div>

          <div className="pt-3 border-t border-[#202720]/10">
            <Link
              to="/contact?mode=quotation"
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
