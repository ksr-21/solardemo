import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { EnquiryForm } from '../components/EnquiryForm';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Link } from '../components/RouterContext';
import { SOLAR_SERVICES, type SolarService } from '../data/services';

export function ServiceDetailPage({ service }: { service: SolarService }) {
  const relatedServices = SOLAR_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Solutions', path: '/#solutions' },
              { name: service.title, path: service.path },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#C6A15B] mb-3">{service.category}</p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-[#202720]">
                {service.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#525B52]">
                {service.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors whitespace-nowrap"
                >
                  <span>Request Consultation for {service.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to="/calculator"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#202720] border border-[#202720]/20 hover:border-[#14532D] transition-colors whitespace-nowrap"
                >
                  <span>Estimate Savings</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] border border-[#202720]/10 overflow-hidden bg-white">
                <SmartImage
                  src={service.image}
                  alt={service.imageAlt}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Ideal For */}
      <section className="bg-white py-18 sm:py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-[#C6A15B]">Overview</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[#202720]">
              How {service.title} Deliver Reliable Value
            </h2>
            {service.overviewParagraphs.map((para, idx) => (
              <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#525B52]">
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 bg-[#F8F7F2] border border-[#202720]/10 p-7">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] mb-4">
              Ideal For
            </h3>
            <ul className="space-y-3.5 text-sm text-[#202720]">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0 mt-1" aria-hidden="true" />
                  <span className="leading-relaxed text-[#525B52]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Key Components & Architecture */}
      <section className="bg-[#F8F7F2] py-18 sm:py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#C6A15B] mb-2">System Engineering</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[#202720]">
              Core Components & Quality Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.keyComponents.map((comp, idx) => (
              <div key={comp.name} className="p-6 bg-white border border-[#202720]/10">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6A15B]">0{idx + 1}.</span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] mt-1.5">
                  {comp.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">{comp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Readable Technical Reference Table */}
      <section className="bg-white py-18 sm:py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium text-[#C6A15B] mb-2">Technical & Planning Reference</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[#202720]">
              Key Planning Parameters
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#202720]/12">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F7F2] border-b border-[#202720]/12 text-xs font-semibold text-[#202720]">
                  <th className="py-3.5 px-5">Parameter</th>
                  <th className="py-3.5 px-5">Indicative Specification / Context</th>
                  <th className="py-3.5 px-5">Planning Guidance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202720]/10 text-sm">
                {service.technicalSpecs.map((row) => (
                  <tr key={row.parameter}>
                    <td className="py-4 px-5 font-medium text-[#202720] align-top whitespace-nowrap">
                      {row.parameter}
                    </td>
                    <td className="py-4 px-5 text-[#202720] align-top">{row.details}</td>
                    <td className="py-4 px-5 text-[#525B52] align-top">{row.guidance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#525B52] p-4 bg-[#F8F7F2] border border-[#202720]/10">
            <strong className="font-semibold text-[#202720]">Verification & Regulatory Note:</strong>{' '}
            {service.verificationNote}
          </p>
        </div>
      </section>

      {/* Execution Steps */}
      <section className="bg-[#F8F7F2] py-18 sm:py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#C6A15B] mb-2">Execution Workflow</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[#202720]">
              Step-by-Step Delivery Process
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {service.processSteps.map((step, idx) => (
              <li key={step.title} className="p-6 bg-white border border-[#202720]/10">
                <span className="font-[family-name:var(--font-mono)] text-xl font-medium text-[#14532D] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[#202720] mt-3">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525B52]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service FAQs & Tailored Enquiry Form */}
      <section id="service-enquiry" className="bg-white py-18 sm:py-20 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#C6A15B] mb-2">Service FAQs</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[#202720]">
                Common Questions on {service.shortTitle}
              </h2>
            </div>
            <FaqAccordion items={service.faqs} />

            <div className="pt-4">
              <p className="text-xs font-medium text-[#525B52] mb-3">Related Solutions</p>
              <ul className="space-y-2 text-sm">
                {relatedServices.map((rel) => (
                  <li key={rel.slug}>
                    <Link to={rel.path} className="text-[#14532D] font-medium hover:underline underline-offset-4">
                      {rel.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultMode={service.slug.includes('commercial') || service.slug.includes('industrial') ? 'commercial' : 'quotation'}
              defaultService={service.defaultEnquiryService}
              showModeTabs={false}
              heading={`Request a ${service.title} Consultation`}
              subheading="Share your location and electricity usage for a site-specific engineering recommendation."
            />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
