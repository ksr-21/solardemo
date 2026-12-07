export interface FaqItem {
  id: string;
  category:
    | 'Costs & Savings'
    | 'System Types'
    | 'Installation & Process'
    | 'Lifespan, Maintenance & Warranty'
    | 'Government Subsidies'
    | 'Commercial & Industrial';
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'solar-installation-cost',
    category: 'Costs & Savings',
    question: 'What is the indicative cost of solar panel installation in India?',
    answer:
      'Turnkey rooftop solar pricing in India depends on system capacity (kW), system type (on-grid, off-grid, or hybrid), module technology (Mono-PERC vs. TOPCon, DCR vs. Non-DCR), inverter brand, and mounting structure complexity (flush vs. elevated). Larger commercial and industrial systems typically achieve a lower cost per kW than small residential systems. Use our Solar Savings Calculator for an indicative range, and request a site-specific engineering quotation for firm pricing.',
    featuredOnHome: true,
  },
  {
    id: 'on-grid-vs-off-grid',
    category: 'System Types',
    question: 'What is the difference between on-grid, off-grid, and hybrid solar systems?',
    answer:
      'An on-grid solar system connects directly to the utility grid via a bi-directional net meter—offering the lowest upfront cost and highest financial return, though it shuts down during power cuts for safety. An off-grid solar system uses batteries and operates independently where grid power is unavailable or unreliable. A hybrid solar system combines both: exporting surplus power to the grid while keeping critical circuits running on lithium battery backup during outages.',
    featuredOnHome: true,
  },
  {
    id: 'solar-panel-lifespan',
    category: 'Lifespan, Maintenance & Warranty',
    question: 'How long do solar panels and inverters typically last?',
    answer:
      'Quality crystalline solar photovoltaic panels are engineered to operate for 25 years or more, with gradual output degradation over time. String inverters typically have an operational lifespan of 8 to 12 years depending on ambient temperature, ventilation, and surge protection, while lithium-iron-phosphate (LFP) batteries commonly last longer than conventional lead-acid banks depending on cycling depth.',
    featuredOnHome: true,
  },
  {
    id: 'solar-maintenance',
    category: 'Lifespan, Maintenance & Warranty',
    question: 'How much maintenance does a solar power system require?',
    answer:
      'Solar systems have no moving parts, so day-to-day maintenance is minimal. In Indian conditions, periodic cleaning of solar panels every 15 to 30 days using clean water and a soft wiper prevents dust losses, complemented by periodic electrical checks of connectors, earthing, surge protectors, and inverter logs. Commercial and industrial owners often opt for a structured Annual Maintenance Contract (AMC).',
    featuredOnHome: true,
  },
  {
    id: 'solar-subsidies-india',
    category: 'Government Subsidies',
    question: 'Who is eligible for residential solar subsidies under PM Surya Ghar in India?',
    answer:
      'PM Surya Ghar: Muft Bijli Yojana provides central financial assistance (CFA) for eligible Indian residential households and group housing societies installing grid-connected rooftop solar systems with compliant Domestic Content Requirement (DCR) modules through registered portal workflows. Because subsidy slabs, eligibility criteria, and disbursement rules are set by MNRE and state DISCOMs, always verify current terms on https://pmsuryaghar.gov.in. SUNVERA SOLAR provides documentation guidance and does not promise subsidy approval.',
    featuredOnHome: true,
  },
  {
    id: 'electricity-bill-savings',
    category: 'Costs & Savings',
    question: 'How much can a rooftop solar system reduce my electricity bill?',
    answer:
      'A properly sized on-grid solar plant can offset a significant share of your monthly energy consumption units—often 70% to 90% of variable energy charges—depending on shadow-free roof space, seasonal weather, and DISCOM net-metering rules. Fixed monthly utility charges and meter rentals generally remain payable to the electricity distribution company.',
    featuredOnHome: true,
  },
  {
    id: 'installation-process',
    category: 'Installation & Process',
    question: 'What are the steps in the solar installation process?',
    answer:
      'The process follows five clear stages: (1) reviewing your electricity bills and energy goals, (2) technical consultation, (3) physical roof and shadow assessment, (4) a customized engineering and financial proposal, and (5) installation, safety testing, DISCOM net-meter commissioning, and after-sales support.',
    featuredOnHome: true,
  },
  {
    id: 'warranty-coverage',
    category: 'Lifespan, Maintenance & Warranty',
    question: 'What warranties apply to a solar installation?',
    answer:
      'Solar projects typically involve separate warranties: manufacturer product and linear performance warranties on solar panels (commonly up to 10–12 years product and 25 years performance, depending on the OEM), manufacturer warranties on inverters (commonly 5–10 years) and batteries, plus workmanship warranty defined in your EPC installation contract. Always review exact OEM warranty certificates before purchase.',
    featuredOnHome: true,
  },
  {
    id: 'residential-vs-industrial',
    category: 'Commercial & Industrial',
    question: 'How do commercial and industrial solar installations differ from residential rooftop solar?',
    answer:
      'Commercial and industrial plants typically operate at higher capacities (15 kW to multi-MW), utilize metal-shed or large RCC roofs, require structural load audits, safety walkways, and potentially HT/LT synchronization or DG synchronization controllers, and may require Chief Electrical Inspector (CEIG) approvals depending on state thresholds.',
    featuredOnHome: false,
  },
  {
    id: 'monsoon-winter-generation',
    category: 'System Types',
    question: 'Do solar panels still generate electricity on cloudy or monsoon days?',
    answer:
      'Yes. Solar panels generate electricity from daylight irradiance even under cloud cover, though output is lower than on clear sunny days. Annual solar sizing in India accounts for monsoon dips by balancing higher generation during dry summer and winter months across the full 12-month billing cycle.',
    featuredOnHome: false,
  },
  {
    id: 'roof-waterproofing',
    category: 'Installation & Process',
    question: 'Will installing solar panels cause roof seepage or leaks?',
    answer:
      'When engineered with proper waterproofing practices—such as chemical anchors sealed with elastomeric waterproofing compounds on RCC roofs, or non-penetrating clamps and EPDM washers on metal industrial roofs—waterproofing integrity is protected.',
    featuredOnHome: false,
  },
  {
    id: 'international-enquiries',
    category: 'Commercial & Industrial',
    question: 'Does SUNVERA SOLAR accept solar consultation enquiries from outside India?',
    answer:
      'Yes. While India is our primary nationwide market, international clients may submit project enquiries via our Contact page and use our Solar Savings Calculator in USD, EUR, or AED for indicative planning. Please note SUNVERA SOLAR does not claim physical offices outside India unless confirmed directly.',
    featuredOnHome: false,
  },
];

export const FAQ_CATEGORIES = Array.from(new Set(FAQ_ITEMS.map((item) => item.category)));
