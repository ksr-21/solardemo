/**
 * Centralized brand, contact, localization, media, and SEO configuration for SUNVERA SOLAR.
 * Replace clearly labelled placeholder values before production launch.
 */

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  /** Conversion rate relative to 1 INR (indicative, configurable) */
  rateFromInr: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    label: 'INR (₹) — India',
    locale: 'en-IN',
    rateFromInr: 1,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD ($) — International',
    locale: 'en-US',
    rateFromInr: 0.0119,
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'EUR (€) — Europe',
    locale: 'en-IE',
    rateFromInr: 0.011,
  },
  AED: {
    code: 'AED',
    symbol: 'AED ',
    label: 'AED — UAE / MENA',
    locale: 'en-AE',
    rateFromInr: 0.0437,
  },
};

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_solar_architecture_1796673994815.jpg',
  residential: '/src/assets/images/residential_rooftop_solar_1796673995738.jpg',
  commercial: '/src/assets/images/commercial_solar_building_1796673995547.jpg',
  industrial: '/src/assets/images/industrial_solar_plant_1796673996193.jpg',
  engineering: '/src/assets/images/solar_engineering_inspection_1796674009103.jpg',
  agriculture: '/src/assets/images/solar_water_pump_farm_1796673998139.jpg',
  onGrid: '/src/assets/images/ongrid_netmeter_solar_1796675257549.jpg',
  offGrid: '/src/assets/images/offgrid_battery_solar_1796675257933.jpg',
  hybrid: '/src/assets/images/hybrid_lithium_solar_1796675258111.jpg',
  maintenance: '/src/assets/images/solar_maintenance_cleaning_1796675258675.jpg',
  subsidyPergola: '/src/assets/images/solar_subsidy_pergola_home_1796675258778.jpg',
  topconCloseup: '/src/assets/images/topcon_bifacial_closeup_1796675260045.jpg',
} as const;

const getEnv = (key: string, fallback: string): string => {
  if (typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string> }).env) {
    const val = (import.meta as { env?: Record<string, string> }).env?.[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  return fallback;
};

export const SITE_CONFIG = {
  brand: {
    name: 'SUNVERA SOLAR',
    legalName: 'SUNVERA SOLAR Energy Solutions [Update Legal Entity Name]',
    tagline: 'Powering a Brighter Tomorrow.',
    shortDescription:
      'Reliable, efficient, and sustainable solar energy solutions for homes, businesses, and industries across India and select international enquiries.',
    industry: 'Solar Energy & Renewable Energy Solutions',
    primaryMarket: 'India (Nationwide)',
    secondaryMarket: 'International Enquiries Supported',
    /** Set to true once real company registration & office details replace placeholders */
    hasVerifiedPhysicalOffice: false,
  },
  colors: {
    primary: '#14532D',
    secondary: '#16A34A',
    background: '#FFFFFF',
    alternateBackground: '#F8F7F2',
    accent: '#C6A15B',
    text: '#202720',
  },
  contact: {
    phoneDisplay: getEnv('VITE_CONTACT_PHONE', '+91 00000 00000 [Configure Phone]'),
    phoneHref: getEnv('VITE_CONTACT_PHONE', '+910000000000').replace(/[^+\d]/g, ''),
    whatsappNumber: getEnv('VITE_WHATSAPP_NUMBER', '910000000000').replace(/[^\d]/g, ''),
    whatsappDefaultMessage:
      'Hello SUNVERA SOLAR, I would like to request a solar energy consultation.',
    email: getEnv('VITE_CONTACT_EMAIL', 'enquiries@sunverasolar.example'),
    internationalEmail: getEnv('VITE_CONTACT_EMAIL', 'international@sunverasolar.example'),
    officeAddressPlaceholder:
      'Corporate Office Address [Configure Street, City, State, PIN Code in src/config/siteConfig.ts]',
    businessHours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST [Configurable]',
    gstOrCinPlaceholder: 'GSTIN / CIN [Add verified registration details before launch]',
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com', placeholder: true },
    { label: 'Instagram', href: 'https://www.instagram.com', placeholder: true },
    { label: 'YouTube', href: 'https://www.youtube.com', placeholder: true },
    { label: 'X', href: 'https://x.com', placeholder: true },
  ],
  serviceCoverage: {
    indiaRegions: [
      'Maharashtra',
      'Gujarat',
      'Rajasthan',
      'Karnataka',
      'Tamil Nadu',
      'Telangana',
      'Delhi NCR',
      'Uttar Pradesh',
      'Madhya Pradesh',
      'Punjab & Haryana',
      'Kerala',
      'West Bengal',
    ],
    internationalNote:
      'While India is our primary service market, SUNVERA SOLAR welcomes project consultations and technical enquiries from international customers. Please note we do not claim local offices outside India unless explicitly confirmed in writing.',
  },
  editorialAuthor: {
    name: 'SUNVERA SOLAR Technical Editorial Desk',
    role: 'Solar Engineering & Policy Research Team [Configure Named Reviewer]',
    reviewNote:
      'Technical and regulatory details are drafted for educational guidance and must be verified against current MNRE, state DISCOM, and BIS notifications prior to project contracting.',
  },
  analytics: {
    ga4MeasurementId: getEnv('VITE_GA4_MEASUREMENT_ID', ''),
    gtmId: getEnv('VITE_GTM_ID', ''),
    gscVerification: getEnv('VITE_GSC_VERIFICATION', ''),
  },
  localization: {
    defaultLocale: 'en-IN',
    defaultCurrency: 'INR' as CurrencyCode,
    supportedFutureLocales: ['en-IN', 'en-US', 'hi-IN (planned)', 'mr-IN (planned)', 'gu-IN (planned)'],
  },
  seoDefaults: {
    siteName: 'SUNVERA SOLAR',
    titleSuffix: ' | SUNVERA SOLAR',
    defaultImage: BRAND_IMAGES.hero,
    twitterCard: 'summary_large_image',
  },
} as const;

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other Indian State / UT',
  'International (Outside India)',
] as const;

export const CUSTOMER_TYPES = [
  { value: 'residential', label: 'Residential Home / Villa' },
  { value: 'housing-society', label: 'Group Housing Society / RWA' },
  { value: 'commercial', label: 'Commercial Building / Office / Retail' },
  { value: 'industrial', label: 'Industrial Factory / Warehouse' },
  { value: 'agricultural', label: 'Agricultural / Solar Water Pumping' },
  { value: 'international', label: 'International Project Enquiry' },
] as const;

export const ENQUIRY_SERVICES = [
  'Residential Solar Solutions',
  'Commercial Solar Solutions',
  'Industrial Solar Solutions',
  'On-Grid Solar Systems',
  'Off-Grid Solar Systems',
  'Hybrid Solar Systems',
  'Solar Panel Installation',
  'Solar Maintenance & AMC',
  'Solar Water Pumps',
  'Government Subsidy Assistance',
  'General Solar Consultation',
] as const;
