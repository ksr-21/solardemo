import { BRAND_IMAGES } from '../config/siteConfig';

export interface BlogComparisonRow {
  col1: string;
  col2: string;
  col3: string;
}

export interface BlogArticle {
  slug: string;
  path: string;
  title: string;
  category:
    | 'Solar Fundamentals'
    | 'Costs & ROI'
    | 'Government Subsidies'
    | 'Commercial & Industrial'
    | 'Maintenance & Technology';
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  excerpt: string;
  directAnswer: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  comparisonTable?: {
    caption: string;
    headers: [string, string, string];
    rows: BlogComparisonRow[];
  };
  glossary?: { term: string; definition: string }[];
  verificationChecklist: string[];
  relatedServicePath: string;
  relatedServiceLabel: string;
  seo: {
    title: string;
    description: string;
  };
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'complete-guide-residential-rooftop-solar-india',
    path: '/blog/complete-guide-residential-rooftop-solar-india',
    title: 'Complete Guide to Residential Rooftop Solar Installation in India',
    category: 'Solar Fundamentals',
    publishedDate: '2026-01-15',
    updatedDate: '2026-03-02',
    readTime: '7 min read',
    excerpt:
      'Everything Indian homeowners need to evaluate before installing rooftop solar—from sizing by monthly bill and roof area to net metering and safety standards.',
    directAnswer:
      'A residential rooftop solar installation in India converts sunlight into household electricity using rooftop PV panels and a grid-tied or hybrid inverter. Most Indian homes install between 3 kW and 10 kW, needing roughly 85–100 sq. ft. of shadow-free roof per kW, and connect via a DISCOM bi-directional net meter to offset monthly electricity bills.',
    image: BRAND_IMAGES.residential,
    imageAlt: 'Residential rooftop solar panels neatly aligned on a modern Indian home terrace',
    sections: [
      {
        heading: 'How to Size a Rooftop Solar System for Your Home',
        paragraphs: [
          'Sizing begins with your 12-month electricity consumption in units (kWh), not just a single summer or winter bill. In India, 1 kW of well-sited rooftop solar typically generates an indicative average of 3.5 to 4.5 kWh per day (around 105 to 135 units per month), depending on regional sunlight and shading.',
          'Check two physical limits early: your shadow-free rooftop area (roughly 85–100 sq. ft. per kW) and your sanctioned utility load listed on your monthly electricity bill, as most state DISCOMs cap net-metered solar capacity relative to sanctioned load.',
        ],
        bullets: [
          'Review 12 months of electricity bills to calculate average monthly kWh usage.',
          'Check afternoon and morning shadows from water tanks, parapet walls, and nearby buildings.',
          'Verify whether an elevated structure is needed to keep the terrace usable.',
        ],
      },
      {
        heading: 'Key Safety & Quality Checkpoints Before Signing a Contract',
        paragraphs: [
          'Compare proposals beyond total price per kW. Confirm module technology (Mono-PERC vs. N-Type TOPCon), inverter warranty duration, hot-dip galvanized or anodized aluminum mounting thickness, UV-rated DC cabling, AC/DC surge protection devices, and dedicated copper-bonded earthing pits.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Indicative Residential System Sizing Reference (India)',
      headers: ['Typical Monthly Units (kWh)', 'Indicative System Size', 'Approx. Shadow-Free Roof Area'],
      rows: [
        { col1: '250 – 380 units', col2: '3 kW', col3: '260 – 300 sq. ft.' },
        { col1: '450 – 650 units', col2: '5 kW', col3: '425 – 500 sq. ft.' },
        { col1: '750 – 1,050 units', col2: '8 kW', col3: '680 – 800 sq. ft.' },
        { col1: '950 – 1,350 units', col2: '10 kW', col3: '850 – 1,000 sq. ft.' },
      ],
    },
    glossary: [
      { term: 'kW (Kilowatt)', definition: 'Peak rated power capacity of a solar panel array under standard test conditions.' },
      { term: 'kWh (Unit)', definition: 'One kilowatt-hour of electricity consumed or generated over one hour.' },
      { term: 'Net Metering', definition: 'Billing mechanism crediting surplus solar electricity exported to the DISCOM grid.' },
    ],
    verificationChecklist: [
      'Verify local state DISCOM maximum allowed kW capacity relative to sanctioned load.',
      'Confirm current MNRE ALMM and BIS module compliance requirements prior to publishing.',
    ],
    relatedServicePath: '/services/residential-solar',
    relatedServiceLabel: 'Explore Residential Solar Solutions',
    seo: {
      title: 'Complete Guide to Residential Rooftop Solar Installation in India',
      description:
        'Step-by-step guide for Indian homeowners on residential rooftop solar sizing, roof space, net metering, and safety checkpoints.',
    },
  },
  {
    slug: 'pm-surya-ghar-solar-subsidy-guide-india',
    path: '/blog/pm-surya-ghar-solar-subsidy-guide-india',
    title: 'PM Surya Ghar Solar Subsidy in India: Eligibility, Process & Verification',
    category: 'Government Subsidies',
    publishedDate: '2026-01-22',
    updatedDate: '2026-03-05',
    readTime: '6 min read',
    excerpt:
      'A clear, factual overview of India’s residential rooftop solar subsidy framework, DCR module mandates, and how to verify official portal eligibility.',
    directAnswer:
      'PM Surya Ghar: Muft Bijli Yojana is a Government of India scheme offering Direct Benefit Transfer (DBT) financial assistance to eligible residential households installing grid-connected rooftop solar systems with compliant Domestic Content Requirement (DCR) modules through the official National Portal (pmsuryaghar.gov.in).',
    image: BRAND_IMAGES.subsidyPergola,
    imageAlt: 'Contemporary Indian family terrace shaded by an elevated rooftop solar pergola system',
    sections: [
      {
        heading: 'Core Eligibility Conditions to Understand',
        paragraphs: [
          'Central financial assistance under PM Surya Ghar is designed for Indian residential electricity consumers owning suitable roof space and holding a valid domestic utility connection. Eligible Group Housing Societies (GHS) and Resident Welfare Associations (RWA) may also access separate common-area provisions subject to official scheme rules.',
          'Systems must be grid-connected and use solar modules manufactured in India using domestically manufactured solar cells (DCR compliant), installed through vendors officially registered on the National Portal.',
        ],
      },
      {
        heading: 'Application & Disbursement Workflow',
        paragraphs: [
          'Homeowners register on the official PM Surya Ghar National Portal using their state, DISCOM name, and electricity consumer number, request technical feasibility, complete compliant installation, undergo DISCOM net-meter inspection, and submit bank details once the commissioning certificate is generated.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Indicative PM Surya Ghar Reference Structure (Verify Official Portal)',
      headers: ['Residential Plant Capacity', 'Historically Referenced Central Subsidy', 'Key Requirement'],
      rows: [
        { col1: '1 kW', col2: 'Indicative ref: ₹30,000', col3: 'Grid-connected + DCR modules' },
        { col1: '2 kW', col2: 'Indicative ref: ₹60,000', col3: 'Grid-connected + DCR modules' },
        { col1: '3 kW and above', col2: 'Indicative ref: ₹78,000 (capped)', col3: 'DISCOM net meter & portal claim' },
      ],
    },
    verificationChecklist: [
      'Verify latest active subsidy slabs directly on https://pmsuryaghar.gov.in before publishing.',
      'Confirm whether any additional state-level subsidy top-up is active in target states.',
      'Verify vendor portal empanelment status before making any claim of direct subsidy filing.',
    ],
    relatedServicePath: '/services/government-subsidy',
    relatedServiceLabel: 'View Government Subsidy Assistance',
    seo: {
      title: 'PM Surya Ghar Solar Subsidy in India: Eligibility & Process Guide',
      description:
        'Understand PM Surya Ghar residential solar subsidy eligibility, DCR module rules, and official National Portal application steps in India.',
    },
  },
  {
    slug: 'on-grid-vs-off-grid-vs-hybrid-solar-comparison',
    path: '/blog/on-grid-vs-off-grid-vs-hybrid-solar-comparison',
    title: 'On-Grid vs. Off-Grid vs. Hybrid Solar Systems: Which Fits Your Needs?',
    category: 'Solar Fundamentals',
    publishedDate: '2026-01-29',
    updatedDate: '2026-03-04',
    readTime: '6 min read',
    excerpt:
      'Compare India’s three primary solar architectures across electricity bill savings, power-cut backup, battery costs, and subsidy eligibility.',
    directAnswer:
      'Choose an on-grid solar system for the lowest upfront cost and maximum bill savings in areas with reliable utility power; choose off-grid for remote sites without grid supply; choose a hybrid solar system when you need both grid net-metering savings and automatic battery backup during power outages.',
    image: BRAND_IMAGES.hybrid,
    imageAlt: 'Modern wall-mounted hybrid solar inverter and lithium home energy storage batteries',
    sections: [
      {
        heading: 'Matching System Architecture to Grid Reliability',
        paragraphs: [
          'The single most important factor when choosing a solar architecture is local electricity grid stability. In metro cities and industrial zones with rare power cuts, on-grid systems avoid battery investment and deliver the quickest payback.',
          'Conversely, in semi-urban areas with frequent daytime or evening outages—or for clinics and home offices where downtime is costly—a hybrid inverter paired with lithium-iron-phosphate (LFP) storage provides uninterrupted continuity.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Side-by-Side Comparison of Solar System Architectures',
      headers: ['Feature', 'On-Grid Solar', 'Hybrid Solar (with LFP) / Off-Grid'],
      rows: [
        { col1: 'Works during grid blackout?', col2: 'No (anti-islanding safety)', col3: 'Yes (via dedicated backup circuits)' },
        { col1: 'Battery replacement cost?', col2: 'None', col3: 'Yes (periodically over plant life)' },
        { col1: 'Net-metering export?', col2: 'Yes (subject to DISCOM)', col3: 'Hybrid: Subject to DISCOM · Off-Grid: No' },
        { col1: 'Upfront CAPEX', col2: 'Lowest', col3: 'Higher due to battery & inverter hardware' },
      ],
    },
    verificationChecklist: [
      'Confirm state DISCOM policy on net metering for hybrid inverters prior to client recommendations.',
    ],
    relatedServicePath: '/services/hybrid-solar',
    relatedServiceLabel: 'Compare Hybrid Solar Systems',
    seo: {
      title: 'On-Grid vs. Off-Grid vs. Hybrid Solar Systems in India',
      description:
        'Detailed comparison of on-grid, off-grid, and hybrid solar power systems in India covering cost, backup during blackouts, and net metering.',
    },
  },
  {
    slug: 'solar-panel-installation-cost-in-india-breakdown',
    path: '/blog/solar-panel-installation-cost-in-india-breakdown',
    title: 'Solar Panel Installation Cost in India: What Drives System Pricing?',
    category: 'Costs & ROI',
    publishedDate: '2026-02-05',
    updatedDate: '2026-03-06',
    readTime: '6 min read',
    excerpt:
      'Break down the real components inside a solar quotation—modules, inverters, mounting structures, safety gear, and approvals—so you can compare quotes fairly.',
    directAnswer:
      'Solar panel installation cost in India is primarily driven by module type (DCR vs. Non-DCR, Mono-PERC vs. TOPCon), inverter brand and architecture, mounting structure design (flush vs. elevated gazebo), balance-of-system safety gear, and project scale. Quotes should always be evaluated on complete component specifications rather than headline price alone.',
    image: BRAND_IMAGES.engineering,
    imageAlt: 'Solar engineer inspecting precision rooftop solar mounting and electrical connections',
    sections: [
      {
        heading: 'Where Your Solar Investment Actually Goes',
        paragraphs: [
          'In a typical turnkey on-grid rooftop plant, solar photovoltaic modules account for roughly 45% to 55% of total project cost, followed by the inverter (15% to 20%), hot-dip galvanized or aluminum mounting structure (10% to 15%), and balance of system (DC/AC cables, ACDB, DCDB, earthing, lightning arrestor, installation labour, and DISCOM coordination).',
          'Elevated pergola-style structures that preserve full terrace walkability use significantly more structural steel than standard low-rise structures, which legitimately increases project cost while adding lifestyle value.',
        ],
      },
      {
        heading: 'Red Flags When Comparing Low-Cost Quotations',
        paragraphs: [
          'Unusually cheap solar quotations often cut corners on non-visible items: thinner mounting steel prone to rust, uncertified DC cables without UV protection, missing DC/AC surge arrestors, or inadequate earthing. Always request a written Bill of Materials (BOM) naming exact brands, cable gauges, and warranty terms.',
        ],
      },
    ],
    verificationChecklist: [
      'Confirm prevailing GST rates applicable to solar power generating systems and EPC contracts before publishing exact tax figures.',
      'Update indicative per-kW cost slabs periodically to reflect current module and inverter market pricing.',
    ],
    relatedServicePath: '/calculator',
    relatedServiceLabel: 'Try the Solar Savings Calculator',
    seo: {
      title: 'Solar Panel Installation Cost in India: Complete Pricing Breakdown',
      description:
        'Understand what drives solar installation costs in India—modules, inverters, structures, safety gear, and how to compare EPC quotations accurately.',
    },
  },
  {
    slug: 'net-metering-in-india-how-solar-billing-works',
    path: '/blog/net-metering-in-india-how-solar-billing-works',
    title: 'How Net Metering Works in India: Understanding Your Post-Solar Electricity Bill',
    category: 'Solar Fundamentals',
    publishedDate: '2026-02-10',
    updatedDate: '2026-03-04',
    readTime: '5 min read',
    excerpt:
      'Learn how bi-directional meters track exported and imported kWh units, why fixed charges still appear on bills, and how net metering differs from net billing.',
    directAnswer:
      'Net metering uses a bi-directional electricity meter to measure both the solar energy your rooftop exports to the utility grid and the grid electricity you draw at night. At the end of the billing cycle, you are billed primarily on the net imported units plus applicable fixed utility charges, subject to state SERC regulations.',
    image: BRAND_IMAGES.onGrid,
    imageAlt: 'Urban Indian home with grid-tied rooftop solar panels, smart inverter, and net metering enclosure',
    sections: [
      {
        heading: 'Net Metering vs. Net Billing (Gross Metering)',
        paragraphs: [
          'Under classic net metering, exported kWh units offset imported kWh units on a one-to-one energy basis during the settlement period. Under net billing or gross metering—applied in certain states above specified kW thresholds—exported solar units are credited at a lower feed-in tariff while imported units are charged at the retail tariff.',
          'Understanding which billing regime your local DISCOM applies to your capacity slab is essential for calculating realistic financial payback.',
        ],
      },
    ],
    verificationChecklist: [
      'Verify latest Electricity (Rights of Consumers) Amendment Rules and state-specific SERC net-metering kW caps.',
    ],
    relatedServicePath: '/services/on-grid-solar',
    relatedServiceLabel: 'Explore On-Grid Solar Systems',
    seo: {
      title: 'How Net Metering Works in India — Solar Electricity Bill Guide',
      description:
        'Clear explanation of bi-directional net metering in India, net metering vs. net billing, and what to expect on your electricity bill after installing solar.',
    },
  },
  {
    slug: 'commercial-rooftop-solar-roi-guide-indian-businesses',
    path: '/blog/commercial-rooftop-solar-roi-guide-indian-businesses',
    title: 'Commercial Rooftop Solar ROI: A Financial Guide for Indian Businesses',
    category: 'Commercial & Industrial',
    publishedDate: '2026-02-14',
    updatedDate: '2026-03-05',
    readTime: '6 min read',
    excerpt:
      'Why commercial offices, hospitals, and retail spaces paying high daytime grid tariffs see compelling long-term energy cost stabilization from rooftop solar.',
    directAnswer:
      'Commercial establishments in India face high daytime grid tariffs that align closely with peak solar generation hours. By offsetting retail electricity purchases on-site, businesses can stabilize long-term operating expenses and evaluate potential tax depreciation benefits with their financial advisors.',
    image: BRAND_IMAGES.commercial,
    imageAlt: 'Commercial corporate campus rooftop fitted with a high-efficiency solar array',
    sections: [
      {
        heading: 'Daytime Load Alignment & Tariff Escalation Protection',
        paragraphs: [
          'Air-conditioning chillers, office lighting, hospital equipment, and commercial refrigeration peak between 9:00 AM and 5:00 PM—directly overlapping with solar PV production. Generating electricity on-site hedges the business against future utility tariff hikes for decades.',
        ],
      },
      {
        heading: 'Evaluating CAPEX vs. Operational Cash Flow',
        paragraphs: [
          'Most mid-sized commercial buildings evaluate direct CAPEX ownership for full control over energy savings and potential accelerated depreciation benefits under Indian income tax provisions. Always have your Chartered Accountant confirm current depreciation rates and applicability for your corporate structure.',
        ],
      },
    ],
    verificationChecklist: [
      'Confirm current Income Tax Act accelerated depreciation rate for renewable energy assets with a qualified CA before citing specific percentages.',
    ],
    relatedServicePath: '/services/commercial-solar',
    relatedServiceLabel: 'Explore Commercial Solar Solutions',
    seo: {
      title: 'Commercial Rooftop Solar ROI Guide for Indian Businesses',
      description:
        'Learn how commercial buildings in India evaluate rooftop solar payback, daytime tariff offset, and financial planning with SUNVERA SOLAR.',
    },
  },
  {
    slug: 'industrial-solar-roof-safety-structural-checklist',
    path: '/blog/industrial-solar-roof-safety-structural-checklist',
    title: 'Industrial Rooftop Solar: Structural Safety & Roof Integrity Checklist',
    category: 'Commercial & Industrial',
    publishedDate: '2026-02-18',
    updatedDate: '2026-03-05',
    readTime: '6 min read',
    excerpt:
      'Key engineering checks factory owners must complete before mounting solar panels on pre-engineered buildings (PEB) and industrial metal sheds.',
    directAnswer:
      'Before installing industrial rooftop solar on a factory metal shed, engineers must verify roof truss and purlin load-bearing margins, sheet corrosion health, non-penetrating or sealed clamping selection, walkway access, and CEIG electrical protection standards.',
    image: BRAND_IMAGES.industrial,
    imageAlt: 'Large-scale industrial solar array arranged neatly across a modern factory metal roof',
    sections: [
      {
        heading: 'Five Mandatory Structural & Safety Checks',
        paragraphs: [
          'Industrial solar arrays add approximately 12 to 15 kg per square metre of distributed dead load plus wind uplift forces. A responsible EPC begins with structural verification rather than assuming every warehouse shed can safely carry a full-roof plant.',
        ],
        bullets: [
          'Inspect PEB drawings or conduct a structural stability review of rafters and purlins.',
          'Evaluate roof sheet gauge, rust patches, and skylight replacement needs before mounting.',
          'Select standing-seam non-penetrating clamps or EPDM-sealed fasteners fixed into purlins.',
          'Design dedicated FRP walkways, cleaning waterlines, and horizontal safety lifelines.',
          'Verify HT/LT transformer capacity and CEIG statutory drawing requirements early.',
        ],
      },
    ],
    verificationChecklist: [
      'Verify state-specific CEIG inspection kW threshold and fire-safety rooftop setback requirements.',
    ],
    relatedServicePath: '/services/industrial-solar',
    relatedServiceLabel: 'Explore Industrial Solar Solutions',
    seo: {
      title: 'Industrial Rooftop Solar Structural Safety & Engineering Checklist',
      description:
        'Essential structural load, leak-proofing, walkway, and CEIG safety checks for factory and warehouse rooftop solar plants in India.',
    },
  },
  {
    slug: 'solar-panel-maintenance-cleaning-guide-india',
    path: '/blog/solar-panel-maintenance-cleaning-guide-india',
    title: 'Solar Panel Maintenance & Cleaning Best Practices for Indian Conditions',
    category: 'Maintenance & Technology',
    publishedDate: '2026-02-22',
    updatedDate: '2026-03-06',
    readTime: '5 min read',
    excerpt:
      'How dust, bird droppings, hard water, and midday cleaning affect solar panel output—and a practical schedule to maintain peak efficiency safely.',
    directAnswer:
      'In dusty Indian climates, uncleaned solar panels can lose 15% to 30% of output due to soiling and localized hotspots. Clean panels early in the morning or late afternoon using low-TDS water and a soft non-abrasive wiper every 15–30 days, paired with periodic electrical inspections.',
    image: BRAND_IMAGES.maintenance,
    imageAlt: 'Solar technician gently cleaning glistening rooftop solar panels with a soft-water brush at sunrise',
    sections: [
      {
        heading: 'Safe Cleaning Do’s and Don’ts',
        paragraphs: [
          'Never spray cold water onto solar glass during hot midday sun, as rapid thermal shock can stress tempered glass and micro-crack solar cells. Avoid harsh detergents, abrasive scrub pads, or standing directly on solar panels.',
        ],
        bullets: [
          'Clean early morning (before 8:30 AM) or late evening when glass is cool.',
          'Use clean, low-mineral water to prevent white calcium scale deposits.',
          'Remove bird droppings promptly to prevent localized cell hotspots.',
          'Check inverter monitoring apps weekly for sudden drops in string generation.',
        ],
      },
    ],
    verificationChecklist: [
      'Confirm panel OEM cleaning instructions (water pressure and approved mild cleaners) before maintenance execution.',
    ],
    relatedServicePath: '/services/solar-maintenance-amc',
    relatedServiceLabel: 'Explore Solar Maintenance & AMC',
    seo: {
      title: 'Solar Panel Maintenance & Cleaning Best Practices in India',
      description:
        'Practical guide to cleaning solar panels safely in India, preventing dust soiling losses, and scheduling preventive solar AMC inspections.',
    },
  },
  {
    slug: 'mono-perc-vs-topcon-bifacial-solar-panels-explained',
    path: '/blog/mono-perc-vs-topcon-bifacial-solar-panels-explained',
    title: 'Mono-PERC vs. N-Type TOPCon & Bifacial Solar Panels Explained',
    category: 'Maintenance & Technology',
    publishedDate: '2026-02-26',
    updatedDate: '2026-03-06',
    readTime: '6 min read',
    excerpt:
      'Understand the technical differences between Mono-PERC, N-Type TOPCon, and bifacial glass-to-glass modules so you can select the right panel for your roof.',
    directAnswer:
      'N-Type TOPCon solar panels offer higher efficiency, lower light-induced degradation, and better high-temperature performance than older P-Type Mono-PERC panels. Bifacial modules can capture additional reflected light from light-colored or elevated roofs, making them well-suited to high-albedo Indian terraces.',
    image: BRAND_IMAGES.topconCloseup,
    imageAlt: 'Close-up of high-efficiency N-Type TOPCon bifacial monocrystalline solar cells on anodized aluminum rails',
    sections: [
      {
        heading: 'Choosing the Right Module Technology for Hot Climates',
        paragraphs: [
          'Solar panels lose a small fraction of voltage as cell temperature rises above 25°C. In warm Indian summers where rooftop module temperatures exceed 55°C–65°C, a lower temperature coefficient—a core advantage of N-Type TOPCon cells—helps retain higher afternoon output.',
          'Bifacial panels harvest sunlight from both the front and rear surfaces. They perform best on elevated structures above white reflective waterproofed terraces rather than dark flush-mounted metal roofs where rear light is blocked.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Module Technology Comparison Overview',
      headers: ['Attribute', 'Mono-PERC (P-Type)', 'N-Type TOPCon / Bifacial'],
      rows: [
        { col1: 'Conversion Efficiency', col2: 'Strong proven baseline', col3: 'Higher wattage per sq. m.' },
        { col1: 'High-Heat Performance', col2: 'Good', col3: 'Improved temperature coefficient' },
        { col1: 'Best Roof Fit', col2: 'Standard flush or angled roofs', col3: 'Space-constrained or light-colored elevated roofs' },
      ],
    },
    verificationChecklist: [
      'Confirm module model inclusion on the latest MNRE ALMM list and BIS IS 14286 certification before procurement.',
    ],
    relatedServicePath: '/services/solar-panel-installation',
    relatedServiceLabel: 'Explore Solar Panel Installation',
    seo: {
      title: 'Mono-PERC vs. N-Type TOPCon & Bifacial Solar Panels Explained',
      description:
        'Compare Mono-PERC, N-Type TOPCon, and bifacial solar panels for Indian heat, efficiency, roof space, and long-term performance.',
    },
  },
  {
    slug: 'solar-water-pumps-indian-agriculture-guide',
    path: '/blog/solar-water-pumps-indian-agriculture-guide',
    title: 'Solar Water Pumps for Indian Agriculture: Sizing, Types & Irrigation Benefits',
    category: 'Solar Fundamentals',
    publishedDate: '2026-03-01',
    updatedDate: '2026-03-07',
    readTime: '5 min read',
    excerpt:
      'A practical guide for Indian farmers and agricultural estates on choosing between AC/DC surface and submersible solar pumps and sizing for borewell head.',
    directAnswer:
      'Agricultural solar water pumps run directly on daytime sunlight without diesel fuel or batteries. Selecting the right 2 HP to 10 HP surface or submersible pump requires matching total dynamic head (water depth plus pipe height) and daily irrigation water volume.',
    image: BRAND_IMAGES.agriculture,
    imageAlt: 'Ground-mounted solar water pump array irrigating a lush green Indian agricultural farm',
    sections: [
      {
        heading: 'How to Size a Solar Pump Correctly',
        paragraphs: [
          'Choosing a solar water pump purely by horsepower (HP) can result in poor flow if the pump head rating does not match your borewell depth. Always measure static water level, drawdown depth during pumping, vertical elevation to storage tanks, and pipe friction losses.',
          'Pairing solar pumping with drip irrigation lowers daily water volume requirements and maximizes irrigated acreage per installed solar kW.',
        ],
      },
    ],
    verificationChecklist: [
      'Verify latest state-wise PM-KUSUM Component-B and Component-C guidelines and MNRE technical specifications prior to citing subsidy percentages.',
    ],
    relatedServicePath: '/services/solar-water-pumps',
    relatedServiceLabel: 'Explore Solar Water Pumps',
    seo: {
      title: 'Solar Water Pumps for Indian Agriculture: Sizing & Selection Guide',
      description:
        'Learn how to size surface and submersible solar water pumps for Indian farms, match borewell head, and integrate drip irrigation.',
    },
  },
];

export const BLOG_CATEGORIES = Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)));

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
