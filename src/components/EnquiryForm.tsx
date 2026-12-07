import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { CUSTOMER_TYPES, ENQUIRY_SERVICES, INDIAN_STATES } from '../config/siteConfig';
import { type EnquiryPayload, validateEnquiryPayload } from '../utils/validation';
import { trackEnquirySubmission } from '../utils/analytics';

export type EnquiryMode = 'consultation' | 'quotation' | 'residential' | 'commercial' | 'international';

interface EnquiryFormProps {
  defaultMode?: EnquiryMode;
  defaultService?: string;
  defaultBill?: string;
  showModeTabs?: boolean;
  heading?: string;
  subheading?: string;
}

const MODE_TABS: { id: EnquiryMode; label: string; defaultCustomer: string; defaultService: string }[] = [
  {
    id: 'consultation',
    label: 'Free Consultation',
    defaultCustomer: 'residential',
    defaultService: 'General Solar Consultation',
  },
  {
    id: 'quotation',
    label: 'Request Quotation',
    defaultCustomer: 'residential',
    defaultService: 'Residential Solar Solutions',
  },
  {
    id: 'residential',
    label: 'Residential Solar',
    defaultCustomer: 'residential',
    defaultService: 'Residential Solar Solutions',
  },
  {
    id: 'commercial',
    label: 'Commercial / Industrial',
    defaultCustomer: 'commercial',
    defaultService: 'Commercial Solar Solutions',
  },
  {
    id: 'international',
    label: 'International Enquiry',
    defaultCustomer: 'international',
    defaultService: 'General Solar Consultation',
  },
];

export function EnquiryForm({
  defaultMode = 'consultation',
  defaultService,
  defaultBill = '',
  showModeTabs = true,
  heading,
  subheading,
}: EnquiryFormProps) {
  const [mode, setMode] = useState<EnquiryMode>(defaultMode);
  const loadedAtRef = useRef<number>(Date.now());

  const [formData, setFormData] = useState<EnquiryPayload>({
    fullName: '',
    phone: '',
    email: '',
    state: defaultMode === 'international' ? 'International (Outside India)' : '',
    city: '',
    customerType:
      defaultMode === 'commercial'
        ? 'commercial'
        : defaultMode === 'international'
          ? 'international'
          : 'residential',
    monthlyBill: defaultBill,
    interestedService: defaultService || 'Residential Solar Solutions',
    additionalRequirements: '',
    country: defaultMode === 'international' ? '' : 'India',
    formType: defaultMode,
    website: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryPayload | 'form', string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<{
    referenceId: string;
    message: string;
    deliveryMode: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const handleModeChange = (nextMode: EnquiryMode) => {
    setMode(nextMode);
    const preset = MODE_TABS.find((t) => t.id === nextMode);
    setFormData((prev) => ({
      ...prev,
      formType: nextMode,
      customerType: preset?.defaultCustomer ?? prev.customerType,
      interestedService: defaultService || preset?.defaultService || prev.interestedService,
      state: nextMode === 'international' ? 'International (Outside India)' : prev.state === 'International (Outside India)' ? '' : prev.state,
      country: nextMode === 'international' ? '' : 'India',
    }));
    setErrors({});
    setServerError(null);
  };

  const updateField = <K extends keyof EnquiryPayload>(field: K, value: EnquiryPayload[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const payload: EnquiryPayload = {
      ...formData,
      formType: mode,
      formLoadedAt: loadedAtRef.current,
    };

    const clientCheck = validateEnquiryPayload(payload, { checkTiming: false });
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        if (json.errors) {
          setErrors(json.errors);
        }
        setServerError(json.message || 'We could not process your enquiry. Please verify your entries and try again.');
        return;
      }

      trackEnquirySubmission(mode, formData.interestedService);
      setSubmitSuccess({
        referenceId: json.referenceId,
        message: json.message,
        deliveryMode: json.deliveryMode,
      });
      setErrors({});
    } catch {
      setServerError(
        'Unable to reach the enquiry server right now. Please try again shortly or reach us directly via phone or email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="enquiry-success"
        className="bg-[#F8F7F2] border border-[#14532D]/25 p-8 space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#14532D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#C6A15B]">Enquiry Confirmed</p>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#202720]">
              Reference ID:{' '}
              <span className="font-[family-name:var(--font-mono)] text-[#14532D]">
                {submitSuccess.referenceId}
              </span>
            </h3>
            <p className="text-sm leading-relaxed text-[#525B52]">{submitSuccess.message}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitSuccess(null);
            loadedAtRef.current = Date.now();
            setFormData((prev) => ({
              ...prev,
              fullName: '',
              phone: '',
              email: '',
              city: '',
              monthlyBill: '',
              additionalRequirements: '',
            }));
          }}
          className="px-5 py-2.5 text-sm font-medium text-[#14532D] border border-[#14532D] hover:bg-[#14532D] hover:text-white transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#202720]/12">
      {(heading || subheading) && (
        <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-[#202720]/10">
          {heading && (
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#202720]">
              {heading}
            </h3>
          )}
          {subheading && <p className="text-sm text-[#525B52] mt-1.5">{subheading}</p>}
        </div>
      )}

      {showModeTabs && (
        <div
          role="tablist"
          aria-label="Enquiry Type"
          className="px-6 sm:px-8 py-4 bg-[#F8F7F2] border-b border-[#202720]/10 flex flex-wrap gap-2"
        >
          {MODE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => handleModeChange(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                mode === tab.id
                  ? 'bg-[#14532D] text-white'
                  : 'bg-white text-[#525B52] border border-[#202720]/12 hover:text-[#202720]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
        {serverError && (
          <div
            role="alert"
            className="p-4 bg-red-50 border border-red-200 text-sm text-red-900 flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Hidden honeypot field for spam protection */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="enquiry-website">Leave this field empty</label>
          <input
            id="enquiry-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website || ''}
            onChange={(e) => updateField('website', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="enq-fullName" className="block text-sm font-medium text-[#202720] mb-1.5">
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="enq-fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'enq-fullName-err' : undefined}
              className={`w-full px-3.5 py-2.5 text-sm border bg-white text-[#202720] ${
                errors.fullName ? 'border-red-600' : 'border-[#202720]/15'
              }`}
            />
            {errors.fullName && (
              <p id="enq-fullName-err" className="mt-1 text-xs text-red-700">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-phone" className="block text-sm font-medium text-[#202720] mb-1.5">
              Phone Number <span className="text-red-700">*</span>
            </label>
            <input
              id="enq-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder={mode === 'international' ? '+1 / +44 / +971 ...' : '+91 98XXX XXXXX'}
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'enq-phone-err' : undefined}
              className={`w-full px-3.5 py-2.5 text-sm border bg-white text-[#202720] ${
                errors.phone ? 'border-red-600' : 'border-[#202720]/15'
              }`}
            />
            {errors.phone && (
              <p id="enq-phone-err" className="mt-1 text-xs text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="enq-email" className="block text-sm font-medium text-[#202720] mb-1.5">
              Email Address <span className="text-red-700">*</span>
            </label>
            <input
              id="enq-email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'enq-email-err' : undefined}
              className={`w-full px-3.5 py-2.5 text-sm border bg-white text-[#202720] ${
                errors.email ? 'border-red-600' : 'border-[#202720]/15'
              }`}
            />
            {errors.email && (
              <p id="enq-email-err" className="mt-1 text-xs text-red-700">
                {errors.email}
              </p>
            )}
          </div>

          {mode === 'international' ? (
            <div>
              <label htmlFor="enq-country" className="block text-sm font-medium text-[#202720] mb-1.5">
                Country / Region <span className="text-red-700">*</span>
              </label>
              <input
                id="enq-country"
                type="text"
                required
                placeholder="e.g., United Arab Emirates, Kenya, Germany"
                value={formData.country || ''}
                onChange={(e) => updateField('country', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720]"
              />
            </div>
          ) : (
            <div>
              <label htmlFor="enq-state" className="block text-sm font-medium text-[#202720] mb-1.5">
                State <span className="text-red-700">*</span>
              </label>
              <select
                id="enq-state"
                required
                value={formData.state}
                onChange={(e) => updateField('state', e.target.value)}
                aria-invalid={Boolean(errors.state)}
                aria-describedby={errors.state ? 'enq-state-err' : undefined}
                className={`w-full px-3.5 py-2.5 text-sm border bg-white text-[#202720] ${
                  errors.state ? 'border-red-600' : 'border-[#202720]/15'
                }`}
              >
                <option value="">Select state or region</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              {errors.state && (
                <p id="enq-state-err" className="mt-1 text-xs text-red-700">
                  {errors.state}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="enq-city" className="block text-sm font-medium text-[#202720] mb-1.5">
              City <span className="text-red-700">*</span>
            </label>
            <input
              id="enq-city"
              type="text"
              required
              placeholder="City or town"
              value={formData.city}
              onChange={(e) => updateField('city', e.target.value)}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'enq-city-err' : undefined}
              className={`w-full px-3.5 py-2.5 text-sm border bg-white text-[#202720] ${
                errors.city ? 'border-red-600' : 'border-[#202720]/15'
              }`}
            />
            {errors.city && (
              <p id="enq-city-err" className="mt-1 text-xs text-red-700">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-customerType" className="block text-sm font-medium text-[#202720] mb-1.5">
              Customer Type <span className="text-red-700">*</span>
            </label>
            <select
              id="enq-customerType"
              required
              value={formData.customerType}
              onChange={(e) => updateField('customerType', e.target.value)}
              aria-invalid={Boolean(errors.customerType)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720]"
            >
              {CUSTOMER_TYPES.map((ct) => (
                <option key={ct.value} value={ct.value}>
                  {ct.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="enq-monthlyBill" className="block text-sm font-medium text-[#202720] mb-1.5">
              Monthly Electricity Bill <span className="text-red-700">*</span>
            </label>
            <input
              id="enq-monthlyBill"
              type="text"
              required
              placeholder={mode === 'international' ? 'e.g., $450 / month' : 'e.g., ₹6,000 / month'}
              value={formData.monthlyBill}
              onChange={(e) => updateField('monthlyBill', e.target.value)}
              aria-invalid={Boolean(errors.monthlyBill)}
              aria-describedby={errors.monthlyBill ? 'enq-monthlyBill-err' : undefined}
              className={`w-full px-3.5 py-2.5 text-sm border bg-white text-[#202720] ${
                errors.monthlyBill ? 'border-red-600' : 'border-[#202720]/15'
              }`}
            />
            {errors.monthlyBill && (
              <p id="enq-monthlyBill-err" className="mt-1 text-xs text-red-700">
                {errors.monthlyBill}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-service" className="block text-sm font-medium text-[#202720] mb-1.5">
              Interested Service <span className="text-red-700">*</span>
            </label>
            <select
              id="enq-service"
              required
              value={formData.interestedService}
              onChange={(e) => updateField('interestedService', e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720]"
            >
              {ENQUIRY_SERVICES.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enq-requirements" className="block text-sm font-medium text-[#202720] mb-1.5">
            Additional Requirements
          </label>
          <textarea
            id="enq-requirements"
            rows={4}
            placeholder="Share approximate rooftop area, sanctioned load, power-cut frequency, or preferred consultation time..."
            value={formData.additionalRequirements}
            onChange={(e) => updateField('additionalRequirements', e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720]"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#525B52] leading-relaxed max-w-md">
            Your enquiry is transmitted securely to our server and validated before confirmation. We never sell or share your contact details with third-party lead aggregators.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="px-7 py-3.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {submitting
              ? 'Submitting Enquiry...'
              : mode === 'quotation'
                ? 'Request Solar Quotation'
                : 'Submit Solar Enquiry'}
          </button>
        </div>
      </form>
    </div>
  );
}
