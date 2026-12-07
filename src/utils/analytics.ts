import { SITE_CONFIG } from '../config/siteConfig';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Initializes Google Analytics 4 and/or Google Tag Manager only when real IDs
 * are configured via environment variables. Never fabricates telemetry data.
 */
export function initializeAnalytics(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  const { ga4MeasurementId, gtmId, gscVerification } = SITE_CONFIG.analytics;

  if (gscVerification && !document.querySelector('meta[name="google-site-verification"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-site-verification';
    meta.content = gscVerification;
    document.head.appendChild(meta);
  }

  if (ga4MeasurementId && /^G-[A-Z0-9]+$/i.test(ga4MeasurementId)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push({ arguments: args });
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId, { anonymize_ip: true });
  }

  if (gtmId && /^GTM-[A-Z0-9]+$/i.test(gtmId)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  }
}

export function trackEvent(eventName: string, params: Record<string, string | number | boolean> = {}): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackWhatsAppClick(source: string): void {
  trackEvent('whatsapp_click', { source });
}

export function trackPhoneClick(source: string): void {
  trackEvent('phone_call_click', { source });
}

export function trackEnquirySubmission(formType: string, service: string): void {
  trackEvent('generate_lead', { form_type: formType, interested_service: service });
}

export function trackCalculatorInteraction(customerType: string, capacityKw: number): void {
  trackEvent('solar_calculator_estimate', { customer_type: customerType, capacity_kw: capacityKw });
}
