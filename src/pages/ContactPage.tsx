import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm, type EnquiryMode } from '../components/EnquiryForm';
import { useRouter } from '../components/RouterContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

export function ContactPage() {
  const { search } = useRouter();
  const params = new URLSearchParams(search);
  const rawMode = params.get('mode');
  const validModes: EnquiryMode[] = ['consultation', 'quotation', 'residential', 'commercial', 'international'];
  const defaultMode: EnquiryMode = validModes.includes(rawMode as EnquiryMode)
    ? (rawMode as EnquiryMode)
    : 'consultation';
  const defaultService = params.get('service') || undefined;
  const defaultBill = params.get('bill') || '';

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappDefaultMessage
  )}`;

  return (
    <div>
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact' }]} />
          <p className="text-xs font-medium text-[#C6A15B] mb-3">Consultation & Quotation Desk</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight text-[#202720] max-w-3xl">
            Speak With Our Solar Engineering Team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#525B52] max-w-2xl">
            Request a free solar consultation, customized project quotation, residential or commercial site review, or international solar enquiry.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Direct Channels */}
          <aside className="lg:col-span-4 space-y-7">
            <div className="p-7 bg-[#F8F7F2] border border-[#202720]/10 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#C6A15B] mb-1">Direct Contact Channels</p>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#202720]">
                  Reach SUNVERA SOLAR
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#14532D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#525B52]">Phone Consultation (Click to Call)</p>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                      onClick={() => trackPhoneClick('contact_page')}
                      className="font-medium text-[#202720] hover:text-[#14532D]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#14532D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#525B52]">Email Enquiry</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                        'Solar Consultation Enquiry — SUNVERA SOLAR'
                      )}`}
                      className="font-medium text-[#202720] hover:text-[#14532D] break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#14532D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#525B52]">WhatsApp Assistance</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('contact_page')}
                      className="font-medium text-[#14532D] hover:underline underline-offset-4"
                    >
                      Start WhatsApp Chat →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#14532D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#525B52]">Consultation Hours</p>
                    <p className="text-[#202720]">{SITE_CONFIG.contact.businessHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#14532D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#525B52]">Office Address (Configurable)</p>
                    <p className="text-[#525B52]">{SITE_CONFIG.contact.officeAddressPlaceholder}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-7 bg-white border border-[#202720]/10 space-y-3">
              <div className="flex items-center gap-2 text-[#14532D]">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[#202720]">
                  International Enquiries
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#525B52]">
                {SITE_CONFIG.serviceCoverage.internationalNote}
              </p>
            </div>
          </aside>

          {/* Right: Multi-Mode Enquiry Form */}
          <div className="lg:col-span-8">
            <EnquiryForm
              defaultMode={defaultMode}
              defaultService={defaultService}
              defaultBill={defaultBill}
              showModeTabs
              heading="Submit Your Solar Requirement"
              subheading="Select an enquiry type below. All fields marked with * are validated on submission."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
