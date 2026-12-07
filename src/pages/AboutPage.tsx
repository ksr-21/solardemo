import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Link } from '../components/RouterContext';
import { BRAND_IMAGES, SITE_CONFIG } from '../config/siteConfig';

const OPERATING_PRINCIPLES = [
  {
    number: '01.',
    title: 'Engineering Accuracy First',
    detail:
      'Every project starts with utility load profiling, shadow analysis, and structural evaluation rather than optimistic sales assumptions.',
  },
  {
    number: '02.',
    title: 'Transparent Component Specifications',
    detail:
      'Proposals itemize module technology, inverter details, mounting material, protection gear, and manufacturer warranty terms upfront.',
  },
  {
    number: '03.',
    title: 'Safety & Roof Longevity',
    detail:
      'Waterproofing preservation, UV-protected DC conduits, dedicated earthing pits, and compliance with Indian electrical connectivity norms.',
  },
  {
    number: '04.',
    title: 'Honest Policy & Financial Guidance',
    detail:
      'We clearly distinguish indicative calculations from firm quotes and direct clients to official government portals for subsidy verification.',
  },
];

export function AboutPage() {
  return (
    <div>
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#C6A15B] mb-3">About {SITE_CONFIG.brand.name}</p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-[#202720]">
                {SITE_CONFIG.brand.tagline}
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#525B52] max-w-2xl">
                SUNVERA SOLAR is a customer-focused solar energy brand dedicated to designing, installing, and supporting dependable rooftop and ground-mounted photovoltaic systems for homes, commercial buildings, and industrial facilities across India—with scalable support for international enquiries.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact?mode=consultation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services/solar-panel-installation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#202720] border border-[#202720]/20 hover:border-[#14532D] transition-colors"
                >
                  <span>Explore Our Installation Process</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] border border-[#202720]/10 overflow-hidden bg-white">
                <SmartImage
                  src={BRAND_IMAGES.engineering}
                  alt="SUNVERA SOLAR engineer inspecting rooftop photovoltaic panels"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#C6A15B] mb-3">Our Operating Philosophy</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium text-[#202720]">
              How We Approach Every Solar Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OPERATING_PRINCIPLES.map((item) => (
              <div key={item.title} className="p-7 bg-[#F8F7F2]/60 border border-[#202720]/10">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6A15B]">{item.number}</span>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#202720] mt-2">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525B52]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Scope & Configurable Credentials Notice */}
      <section className="bg-[#F8F7F2] py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-[#C6A15B]">Geographic Focus</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[#202720]">
              India Nationwide & International Scalability
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#525B52]">
              Our primary focus is serving residential, commercial, agricultural, and industrial customers across India, including {SITE_CONFIG.serviceCoverage.indiaRegions.join(', ')}.
            </p>
            <p className="text-sm leading-relaxed text-[#525B52]">
              {SITE_CONFIG.serviceCoverage.internationalNote}
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#202720]/12 p-7 space-y-4">
            <p className="text-xs font-medium text-[#C6A15B]">Configurable Corporate Credentials</p>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
              Entity & Compliance Details (Editable Placeholder)
            </h3>
            <p className="text-sm leading-relaxed text-[#525B52]">
              In line with our strict accuracy commitment, SUNVERA SOLAR does not publish unverified installation totals, fabricated certifications, or unconfirmed government approvals. Update verified company credentials in <code className="font-[family-name:var(--font-mono)] text-xs bg-[#F8F7F2] px-1.5 py-0.5">src/config/siteConfig.ts</code> prior to production launch:
            </p>
            <dl className="space-y-2.5 text-sm pt-2 border-t border-[#202720]/10">
              <div>
                <dt className="text-xs text-[#525B52]">Legal Entity Name</dt>
                <dd className="font-medium text-[#202720]">{SITE_CONFIG.brand.legalName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#525B52]">Registered Office Address</dt>
                <dd className="font-medium text-[#202720]">{SITE_CONFIG.contact.officeAddressPlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#525B52]">Tax / Corporate Registration</dt>
                <dd className="font-medium text-[#202720]">{SITE_CONFIG.contact.gstOrCinPlaceholder}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
