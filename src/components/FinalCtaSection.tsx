import { ArrowRight, Phone } from 'lucide-react';
import { Link } from './RouterContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { trackPhoneClick } from '../utils/analytics';

interface FinalCtaSectionProps {
  headline?: string;
  description?: string;
}

export function FinalCtaSection({
  headline = 'Your Journey Towards Smarter Energy Starts Here.',
  description = 'Speak with our solar engineering desk for a transparent site assessment, tailored system sizing, and clear component specifications.',
}: FinalCtaSectionProps) {
  return (
    <section className="bg-[#14532D] text-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#C6A15B] mb-4">SUNVERA SOLAR Consultation</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-white">
            {headline}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/80 max-w-2xl">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact?mode=quotation"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#14532D] bg-white hover:bg-[#F8F7F2] transition-colors whitespace-nowrap"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={`tel:${SITE_CONFIG.contact.phoneHref}`}
              onClick={() => trackPhoneClick('final_cta')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              <span>Talk to Our Solar Experts</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
