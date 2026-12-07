import { BRAND_IMAGES } from '../config/siteConfig';

export interface ServiceComparisonRow {
  parameter: string;
  details: string;
  guidance: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface SolarService {
  slug: string;
  path: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  category: 'By Customer Segment' | 'By System Architecture' | 'Lifecycle & Policy Services';
  image: string;
  imageAlt: string;
  featuredOnHome: boolean;
  summary: string;
  overviewParagraphs: string[];
  idealFor: string[];
  keyComponents: { name: string; description: string }[];
  technicalSpecs: ServiceComparisonRow[];
  processSteps: { title: string; detail: string }[];
  verificationNote: string;
  faqs: ServiceFaq[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  defaultEnquiryService: string;
}

export const SOLAR_SERVICES: SolarService[] = [
  {
    slug: 'residential-solar',
    path: '/services/residential-solar',
    shortTitle: 'Residential Solar',
    title: 'Residential Solar Solutions',
    subtitle: 'Architectural rooftop solar systems engineered for Indian homes, independent villas, and group housing societies.',
    category: 'By Customer Segment',
    image: BRAND_IMAGES.residential,
    imageAlt: 'Modern Indian residential rooftop fitted with monocrystalline solar panels on anodized mounting rails',
    featuredOnHome: true,
    summary:
      'Reduce household electricity bills with clean rooftop photovoltaic systems designed for Indian weather, net metering, and residential subsidy eligibility.',
    overviewParagraphs: [
      'Residential rooftop solar enables homeowners and housing societies to generate clean daytime electricity directly from unused terrace or sloped-roof space. When paired with an approved bi-directional net meter from the local distribution company (DISCOM), surplus daytime power is exported to the utility grid and adjusted against evening or night-time consumption.',
      'SUNVERA SOLAR approaches residential projects with architectural sensitivity and electrical safety first. Every system is sized using actual 12-month electricity bill history, roof shadow modelling, structural load evaluation, and wind-zone mounting design suited to local Indian climates.',
    ],
    idealFor: [
      'Independent bungalows, villas, and row houses with shadow-free RCC or pitched roofs',
      'Households with monthly electricity bills starting around ₹2,500 and above',
      'Group Housing Societies (GHS) and Resident Welfare Associations (RWA) offsetting common-area lift, corridor, and water-pump loads',
      'Homeowners preparing for electric vehicle (EV) home charging and higher summer cooling loads',
    ],
    keyComponents: [
      {
        name: 'High-Efficiency Monocrystalline / TOPCon Modules',
        description:
          'Selected to meet applicable MNRE Approved List of Models and Manufacturers (ALMM) and BIS standards where required for domestic installations.',
      },
      {
        name: 'Smart String or Micro-Inverter',
        description:
          'Converts DC solar power to grid-synchronized AC power with built-in anti-islanding protection and mobile generation monitoring.',
      },
      {
        name: 'Hot-Dip Galvanized or Anodized Aluminum Structure',
        description:
          'Corrosion-resistant elevated or flush mounting engineered to preserve terrace waterproofing and allow comfortable rooftop access.',
      },
      {
        name: 'ACDB, DCDB, Earthing & Lightning Protection',
        description:
          'Dedicated surge protection devices (SPDs), DC/AC isolation switches, copper-bonded earthing pits, and UV-resistant DC cabling.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Typical Capacity Range',
        details: '2 kW to 10 kW (independent homes); 10 kW to 150+ kW (housing societies)',
        guidance: 'Sized to annual kWh consumption and DISCOM sanctioned load limits',
      },
      {
        parameter: 'Shadow-Free Roof Area',
        details: 'Approximately 85–100 sq. ft. per kW installed',
        guidance: 'Elevated pergola-style structures available where terrace usability matters',
      },
      {
        parameter: 'Indicative Generation',
        details: 'Roughly 3.5 to 4.5 units (kWh) per kW per day across Indian climates',
        guidance: 'Varies by city irradiance, tilt angle, shading, and seasonal monsoon cover',
      },
      {
        parameter: 'Subsidy Eligibility Framework',
        details: 'PM Surya Ghar: Muft Bijli Yojana for eligible grid-connected residential systems',
        guidance: 'Subject to official National Portal registration, DCR modules, and DISCOM approval',
      },
    ],
    processSteps: [
      {
        title: 'Electricity Bill & Load Review',
        detail: 'We analyse 12 months of utility bills and your sanctioned load to size the optimal kW plant.',
      },
      {
        title: 'Physical Roof & Shadow Survey',
        detail: 'Engineers inspect roof waterproofing, orientation, parapet shading, and earthing routes.',
      },
      {
        title: 'Proposal & Portal Registration',
        detail: 'Receive a transparent bill of materials, generation estimate, and guidance on National Portal / DISCOM feasibility.',
      },
      {
        title: 'Installation, Net Metering & Handover',
        detail: 'Neat mechanical and electrical execution, safety testing, DISCOM net-meter commissioning, and monitoring app setup.',
      },
    ],
    verificationNote:
      'Subsidy slabs, sanctioned load caps, and net-metering billing rules vary by state electricity regulatory commission (SERC) and must be verified against official MNRE and local DISCOM notifications.',
    faqs: [
      {
        question: 'How much roof space is required for a 5 kW residential solar system?',
        answer:
          'A typical 5 kW rooftop plant using high-efficiency modules requires roughly 425 to 500 sq. ft. of shadow-free roof area. Exact area depends on module wattage, row spacing, and whether an elevated structure is selected.',
      },
      {
        question: 'Will rooftop solar installation damage my terrace waterproofing?',
        answer:
          'When properly executed using chemical anchoring, waterproof sealants, or non-penetrating ballasted concrete foundations where structurally permissible, rooftop waterproofing remains intact.',
      },
    ],
    seo: {
      title: 'Residential Solar Solutions in India — Rooftop Solar for Homes',
      description:
        'Explore residential rooftop solar installation in India with SUNVERA SOLAR. Learn about system sizing, net metering, safety standards, and PM Surya Ghar subsidy guidance.',
      keywords: [
        'residential rooftop solar installation',
        'home solar panel system India',
        'rooftop solar for villas',
        'PM Surya Ghar residential solar',
      ],
    },
    defaultEnquiryService: 'Residential Solar Solutions',
  },
  {
    slug: 'commercial-solar',
    path: '/services/commercial-solar',
    shortTitle: 'Commercial Solar',
    title: 'Commercial Solar Solutions',
    subtitle: 'High-efficiency rooftop solar power plants designed to lower operating electricity expenses for offices, hospitals, institutions, and retail spaces.',
    category: 'By Customer Segment',
    image: BRAND_IMAGES.commercial,
    imageAlt: 'Contemporary glass and concrete corporate office building rooftop with commercial solar photovoltaic arrays',
    featuredOnHome: true,
    summary:
      'Offset high commercial electricity tariffs during peak daytime operating hours with engineered solar plants built for long-term reliability and corporate ESG reporting.',
    overviewParagraphs: [
      'Commercial establishments in India typically pay some of the highest grid electricity tariffs while consuming the majority of their power during sunlit business hours for HVAC, lighting, IT infrastructure, and elevators. This load profile makes commercial rooftop solar one of the strongest operational cost-reduction investments available.',
      'SUNVERA SOLAR delivers disciplined engineering, clean roof layouts, statutory electrical compliance, and transparent performance documentation so commercial property owners and facility managers can evaluate payback with clarity.',
    ],
    idealFor: [
      'Corporate office buildings, IT parks, and business centres',
      'Hospitals, diagnostic centres, schools, colleges, and universities',
      'Hotels, resorts, banquet halls, and retail showrooms',
      'Cold storage facilities, fuel stations, and commercial warehouses',
    ],
    keyComponents: [
      {
        name: 'Commercial High-Wattage Mono-PERC / N-Type TOPCon Modules',
        description:
          'Higher conversion efficiency and improved temperature coefficient to maximize kW capacity on limited urban roof footprints.',
      },
      {
        name: 'Multi-MPPT Commercial String Inverters',
        description:
          'Independent string tracking mitigates partial shading from rooftop chillers, lift rooms, and parapet walls.',
      },
      {
        name: 'Zero-Export or Net-Metering Control Devices',
        description:
          'Supports DISCOM net metering, gross metering, or diesel generator (DG) synchronization where daytime captive consumption is preferred.',
      },
      {
        name: 'SCADA & Energy Monitoring Dashboard',
        description:
          'Enables facility teams to track real-time kW generation, string health, and historical kWh yield for energy audits.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Typical Capacity Range',
        details: '15 kW to 500 kW rooftop or carport solar systems',
        guidance: 'Matched to daytime base load, transformer capacity, and state net-metering rules',
      },
      {
        parameter: 'Tariff Impact Context',
        details: 'Commercial tariffs commonly range between ₹9 and ₹15+ per kWh depending on state',
        guidance: 'Higher grid tariffs shorten indicative payback periods',
      },
      {
        parameter: 'Tax & Accounting Note',
        details: 'Accelerated depreciation benefits may apply under Indian Income Tax rules',
        guidance: 'Must be confirmed by your Chartered Accountant against current Finance Act provisions',
      },
      {
        parameter: 'DG Synchronization',
        details: 'Optional reverse-power protection & PV-DG controller integration',
        guidance: 'Prevents inverter shutdown or reverse current during grid outages on generator backup',
      },
    ],
    processSteps: [
      {
        title: 'Interval Load & Tariff Audit',
        detail: 'Review daytime demand curves, sanctioned contract demand, and utility tariff structure.',
      },
      {
        title: 'Structural & Shading Engineering',
        detail: '3D solar layout around HVAC units, skylights, and fire pathways with wind-load compliance.',
      },
      {
        title: 'Commercial Techno-Financial Proposal',
        detail: 'Detailed CAPEX breakdown, conservative generation simulation, and indicative payback schedule.',
      },
      {
        title: 'Minimal-Disruption Execution & CEIG Support',
        detail: 'Planned cable routing, safety barricading, Chief Electrical Inspector (CEIG) documentation where applicable, and commissioning.',
      },
    ],
    verificationNote:
      'Commercial net-metering caps, banking charges, CEIG inspection thresholds, and accelerated depreciation rates depend on state DISCOM regulations and current tax statutes and must be independently verified.',
    faqs: [
      {
        question: 'Can solar work alongside our building diesel generator (DG)?',
        answer:
          'Yes. By installing a compatible PV-DG synchronization controller, the solar system can safely share daytime load with the diesel generator while maintaining minimum generator loading limits to prevent reverse power flow.',
      },
      {
        question: 'Will installation interrupt daily office or hospital operations?',
        answer:
          'Roof mechanical work happens outside work zones, and the final electrical tie-in to the LT/HT panel is scheduled during a planned low-load window such as a Sunday or after-hours maintenance slot.',
      },
    ],
    seo: {
      title: 'Commercial Solar Solutions in India — Solar Power for Businesses',
      description:
        'Lower commercial electricity costs with engineered rooftop solar power plants from SUNVERA SOLAR. Solutions for offices, hospitals, institutions, hotels, and retail.',
      keywords: [
        'commercial solar solutions',
        'solar energy solutions for businesses',
        'commercial rooftop solar India',
        'office building solar power plant',
      ],
    },
    defaultEnquiryService: 'Commercial Solar Solutions',
  },
  {
    slug: 'industrial-solar',
    path: '/services/industrial-solar',
    shortTitle: 'Industrial Solar',
    title: 'Industrial Solar Solutions',
    subtitle: 'Utility-grade rooftop and ground-mounted captive solar power plants engineered for manufacturing plants, logistics parks, and heavy industry.',
    category: 'By Customer Segment',
    image: BRAND_IMAGES.industrial,
    imageAlt: 'Expansive modern industrial manufacturing facility roof with symmetrical industrial solar power arrays',
    featuredOnHome: true,
    summary:
      'Stabilize long-term industrial energy expenses, reduce carbon intensity per unit produced, and utilize large metal-shed roofs with safety-first solar engineering.',
    overviewParagraphs: [
      'Manufacturing units, textile mills, pharmaceutical plants, automotive suppliers, and logistics hubs operate large metal-sheet roofs and substantial daytime electrical loads. Industrial solar power systems convert this structural footprint into a predictable on-site power asset.',
      'Industrial sites demand strict adherence to structural roof load checks, non-penetrating standing-seam or leak-proof trapezoidal clamping, HT/LT transformer synchronization, walkway safety lifelines, and rigorous preventive O&M.',
    ],
    idealFor: [
      'Manufacturing factories, CNC & engineering workshops, and assembly plants',
      'Textile, spinning, food processing, packaging, and pharmaceutical facilities',
      'Logistics warehouses, fulfillment hubs, and industrial estates',
      'Export-oriented manufacturers addressing customer Scope 2 decarbonization goals',
    ],
    keyComponents: [
      {
        name: 'Non-Penetrating / Leak-Proof Metal Roof Mounting',
        description:
          'Anodized mini-rails, standing-seam clamps, and EPDM-sealed fasteners selected after sheet thickness and purlin spacing checks.',
      },
      {
        name: 'High-Capacity Industrial String / Central Inverters',
        description:
          'IP65/IP66 rated enclosures designed for high ambient temperatures, dust resistance, and seamless LT or HT grid synchronization.',
      },
      {
        name: 'Rooftop Safety Walkways & Fall-Arrest Systems',
        description:
          'FRP walkways, dedicated cleaning waterlines, and horizontal lifelines integrated so O&M teams work safely without damaging roof sheets.',
      },
      {
        name: 'Protection Relays & CEIG Statutory Compliance',
        description:
          'Over-voltage, under-frequency, earth-fault relays, and single-line diagram (SLD) engineering aligned with state electrical inspectorate norms.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Typical Capacity Range',
        details: '100 kW to Multi-MW rooftop or captive ground-mounted plants',
        guidance: 'Subject to structural roof load stability and transformer / feeder limits',
      },
      {
        parameter: 'Roof Suitability Check',
        details: 'Structural audit of trusses, purlins, and sheet condition prior to design',
        guidance: 'Essential for older industrial sheds before adding ~12–15 kg/m² dead load',
      },
      {
        parameter: 'Grid Interfacing',
        details: '415V LT panel tie-in or 11kV / 33kV HT step-up synchronization',
        guidance: 'Determined by plant capacity and state utility interconnection rules',
      },
      {
        parameter: 'Monitoring & Performance Tracking',
        details: 'String-level telemetry, pyranometer-ready weather stations, and PR reporting',
        guidance: 'Supports proactive fault isolation and ISO 50001 / ESG energy reporting',
      },
    ],
    processSteps: [
      {
        title: 'Plant Load & Roof Structural Assessment',
        detail: 'Evaluate factory load profile, transformer capacity, purlin geometry, and roof sheet integrity.',
      },
      {
        title: 'Detailed Engineering & PVsyst-Style Yield Study',
        detail: 'Prepare array layout, walkway routing, cable tray drawings, and conservative annual kWh estimates.',
      },
      {
        title: 'Statutory Approvals & Procurement',
        detail: 'Coordinate DISCOM feasibility, CEIG drawing approvals, and quality-verified component procurement.',
      },
      {
        title: 'EHS-Compliant Execution & Long-Term O&M',
        detail: 'Safety-monitored installation, commissioning tests, operator training, and scheduled AMC support.',
      },
    ],
    verificationNote:
      'Industrial open-access, captive banking, cross-subsidy surcharges, and CEIG approval thresholds vary significantly across Indian states and must be verified with the applicable state electricity regulatory commission (SERC) and DISCOM.',
    faqs: [
      {
        question: 'Can solar panels be installed on metal-sheet factory roofs without causing leaks?',
        answer:
          'Yes. For standing-seam roofs, non-penetrating clamps avoid drilling altogether. For trapezoidal sheets, high-grade anodized rails with EPDM-sealed self-tapping fasteners fixed into structural purlins maintain weather tightness when installed properly.',
      },
      {
        question: 'How long does an industrial rooftop solar installation typically take?',
        answer:
          'Depending on capacity, material lead times, and statutory approvals (DISCOM/CEIG), industrial installations generally span several weeks to a few months from design sign-off to commissioning.',
      },
    ],
    seo: {
      title: 'Industrial Solar Power Systems in India — Factory & Warehouse Solar',
      description:
        'Engineered industrial rooftop and captive solar power plants for factories and warehouses across India. Structural safety, HT/LT integration, and long-term O&M by SUNVERA SOLAR.',
      keywords: [
        'industrial solar power systems',
        'factory rooftop solar India',
        'warehouse solar installation',
        'captive industrial solar plant',
      ],
    },
    defaultEnquiryService: 'Industrial Solar Solutions',
  },
  {
    slug: 'on-grid-solar',
    path: '/services/on-grid-solar',
    shortTitle: 'On-Grid Systems',
    title: 'On-Grid Solar Systems',
    subtitle: 'Grid-tied photovoltaic systems connected via bi-directional net metering for maximum financial return and minimal maintenance.',
    category: 'By System Architecture',
    image: BRAND_IMAGES.onGrid,
    imageAlt: 'Urban Indian home rooftop solar array paired with a wall-mounted grid-tie inverter and net metering box',
    featuredOnHome: true,
    summary:
      'Generate daytime power, export surplus units to the utility grid for billing credits, and eliminate recurring battery replacement expenses where grid power is reliable.',
    overviewParagraphs: [
      'An on-grid (grid-tied) solar system operates in parallel with your local electricity utility grid. Solar energy generated during daylight hours powers your building loads first; any surplus electricity automatically flows into the utility grid through a bi-directional net meter, earning unit credits according to state net-metering rules.',
      'Because on-grid systems do not require battery banks, they offer the lowest upfront capital cost, highest electrical conversion efficiency, and fastest indicative payback among solar architectures. Note that for line-worker safety, standard on-grid inverters automatically shut down during a grid power cut (anti-islanding protection).',
    ],
    idealFor: [
      'Urban and semi-urban homes, offices, and factories with reliable grid electricity',
      'Residential customers applying under PM Surya Ghar subsidy norms (which require grid-connected systems)',
      'Customers whose primary objective is reducing monthly electricity bills with minimal maintenance',
    ],
    keyComponents: [
      {
        name: 'Solar PV Array',
        description: 'High-efficiency monocrystalline or bifacial panels capturing solar irradiance.',
      },
      {
        name: 'Grid-Tie Inverter (Anti-Islanding Compliant)',
        description: 'Synchronizes voltage and frequency with the utility grid and disconnects instantly during grid failures.',
      },
      {
        name: 'Bi-Directional Net Meter',
        description: 'Records both imported grid energy and exported solar energy for net utility billing.',
      },
      {
        name: 'Protection & Monitoring Suite',
        description: 'DC/AC surge arrestors, earthing network, and Wi-Fi / 4G generation tracking.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Battery Storage Included?',
        details: 'No — uses the utility grid for virtual energy balancing via net metering',
        guidance: 'Choose Hybrid or Off-Grid if backup during grid outages is essential',
      },
      {
        parameter: 'Operation During Grid Outage',
        details: 'Shuts down automatically (mandatory safety anti-islanding)',
        guidance: 'Existing home inverter/UPS or building DG can still operate independently',
      },
      {
        parameter: 'Maintenance Complexity',
        details: 'Low — primarily periodic panel cleaning and electrical inspection',
        guidance: 'No recurring battery bank replacement cycle',
      },
      {
        parameter: 'Typical Financial Profile',
        details: 'Lowest upfront investment and shortest indicative payback among solar types',
        guidance: 'Actual savings depend on local tariff and DISCOM net-metering settlement',
      },
    ],
    processSteps: [
      { title: 'Sanctioned Load Verification', detail: 'Confirm DISCOM allowed solar capacity relative to sanctioned kW load.' },
      { title: 'Net-Metering Application', detail: 'Submit technical feasibility request through state DISCOM or National Portal.' },
      { title: 'Installation & Safety Testing', detail: 'Mount panels, wire ACDB/DCDB, test earthing resistance and insulation.' },
      { title: 'Bi-Directional Meter Commissioning', detail: 'DISCOM inspection, meter installation, and activation of solar export credits.' },
    ],
    verificationNote:
      'Net-metering eligibility caps, gross vs. net billing thresholds, and surplus settlement rates are set by respective State Electricity Regulatory Commissions (SERCs) and must be verified locally.',
    faqs: [
      {
        question: 'Does an on-grid solar system provide power during a blackout?',
        answer:
          'No. Standard on-grid inverters are legally and safely designed to shut down during grid power failures to protect utility maintenance crews from back-feeding electricity.',
      },
      {
        question: 'What happens to extra solar electricity generated when nobody is home?',
        answer:
          'Surplus power is exported through your bi-directional net meter to the utility grid and credited against units you consume at night or on cloudy days, subject to your DISCOM billing policy.',
      },
    ],
    seo: {
      title: 'On-Grid Solar Systems in India — Net Metering & Grid-Tied Solar',
      description:
        'Learn how on-grid solar systems work in India with bi-directional net metering. Compare efficiency, safety, and indicative payback with SUNVERA SOLAR.',
      keywords: [
        'on-grid solar systems',
        'grid-tied solar panel system India',
        'net metering solar installation',
      ],
    },
    defaultEnquiryService: 'On-Grid Solar Systems',
  },
  {
    slug: 'off-grid-solar',
    path: '/services/off-grid-solar',
    shortTitle: 'Off-Grid Systems',
    title: 'Off-Grid Solar Systems',
    subtitle: 'Self-reliant solar power systems with battery storage engineered for remote estates, farmhouses, telecom sites, and areas with unreliable grid supply.',
    category: 'By System Architecture',
    image: BRAND_IMAGES.offGrid,
    imageAlt: 'Standalone off-grid solar eco-farmhouse with ground-mounted photovoltaic panels and shaded lithium battery cabinet',
    featuredOnHome: true,
    summary:
      'Achieve energy independence where grid electricity is absent or unstable, using properly sized PV arrays, charge controllers, and long-life battery banks.',
    overviewParagraphs: [
      'Off-grid solar systems operate completely independently of the utility electricity grid. Solar panels charge a dedicated battery bank through a high-efficiency MPPT solar charge controller or off-grid inverter, supplying dependable AC power both day and night.',
      'Correct load sizing is the cornerstone of a dependable off-grid design. SUNVERA SOLAR calculates connected appliance wattage, surge starting currents (such as water pumps or compressors), and desired days of autonomy so your battery bank is neither undersized nor unnecessarily costly.',
    ],
    idealFor: [
      'Farmhouses, eco-resorts, agricultural estates, and rural residences without reliable grid access',
      'Sites experiencing prolonged or daily power cuts where continuous backup is critical',
      'Remote construction offices, clinics, security posts, and community centres',
    ],
    keyComponents: [
      {
        name: 'Solar PV Array Sized for Autonomy',
        description: 'Engineered to power daytime loads while recharging the battery bank within peak sun hours.',
      },
      {
        name: 'Off-Grid Solar Inverter with MPPT Controller',
        description: 'Pure sine-wave output suitable for sensitive electronics, LED lighting, refrigeration, and motor loads.',
      },
      {
        name: 'Lithium-Iron-Phosphate (LFP) or Solar Tubular Battery Bank',
        description: 'Configured for deep-cycle solar discharge with battery management system (BMS) protection for LFP options.',
      },
      {
        name: 'Balanced Load Distribution Panel',
        description: 'Separates essential backup circuits from non-essential heavy loads to protect battery longevity.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Grid Connection Required?',
        details: 'No — operates completely standalone (optional grid/DG bypass charging possible)',
        guidance: 'No DISCOM net-metering approval required for pure standalone systems',
      },
      {
        parameter: 'Battery Options',
        details: 'LiFePO4 (LFP) lithium banks or deep-cycle C10 solar lead-acid batteries',
        guidance: 'LFP offers higher usable depth of discharge, faster charging, and longer cycle life',
      },
      {
        parameter: 'Subsidy Note',
        details: 'Standard PM Surya Ghar rooftop subsidy applies to grid-connected residential systems',
        guidance: 'Off-grid systems generally do not qualify for residential grid-tied subsidy schemes',
      },
      {
        parameter: 'Sizing Priority',
        details: 'Driven by daily kWh backup requirement and peak surge load (kVA)',
        guidance: 'Requires an appliance-by-appliance load sheet before quotation',
      },
    ],
    processSteps: [
      { title: 'Appliance & Backup Hours Audit', detail: 'List every load to run during daytime and night, including motor surge loads.' },
      { title: 'Battery Autonomy & PV Sizing', detail: 'Match kWh storage capacity and solar kW array to winter/monsoon irradiance.' },
      { title: 'Safe Battery Enclosure & Wiring', detail: 'Ventilated battery housing, DC fuses, surge arrestors, and clean distribution.' },
      { title: 'Load Testing & User Orientation', detail: 'Test failover, peak load handling, and share battery care best practices.' },
    ],
    verificationNote:
      'Battery lifespan depends heavily on ambient temperature, depth of discharge, and charging discipline. Manufacturer warranty terms should be reviewed prior to finalizing battery chemistry.',
    faqs: [
      {
        question: 'Should I choose Lithium (LFP) or tubular lead-acid batteries for an off-grid system?',
        answer:
          'Lithium-iron-phosphate (LFP) batteries cost more upfront but require zero water top-ups, charge significantly faster, occupy less space, and deliver higher usable cycle life compared to conventional lead-acid batteries.',
      },
      {
        question: 'Can an off-grid system run air conditioners and water pumps?',
        answer:
          'Yes, provided the inverter kVA rating, solar array size, and battery bank are specifically engineered to handle both the starting surge current and continuous energy draw of those appliances.',
      },
    ],
    seo: {
      title: 'Off-Grid Solar Systems in India — Standalone Solar with Battery Backup',
      description:
        'Design reliable off-grid solar systems with lithium or solar tubular battery storage for farmhouses, remote sites, and power-cut-prone areas with SUNVERA SOLAR.',
      keywords: [
        'off-grid solar systems',
        'standalone solar power system India',
        'solar system with battery backup',
      ],
    },
    defaultEnquiryService: 'Off-Grid Solar Systems',
  },
  {
    slug: 'hybrid-solar',
    path: '/services/hybrid-solar',
    shortTitle: 'Hybrid Solar Systems',
    title: 'Hybrid Solar Systems',
    subtitle: 'Intelligent grid-interactive solar systems combining net-metering bill savings with seamless lithium battery backup during power outages.',
    category: 'By System Architecture',
    image: BRAND_IMAGES.hybrid,
    imageAlt: 'Sleek wall-mounted hybrid solar inverter paired with modular lithium-iron-phosphate energy storage batteries',
    featuredOnHome: true,
    summary:
      'Enjoy the best of both worlds: export surplus solar power to the grid for utility savings while keeping critical circuits automatically powered during grid blackouts.',
    overviewParagraphs: [
      'Hybrid solar systems bridge the gap between on-grid and off-grid solar. Using a smart hybrid inverter paired with a compact lithium (or compatible) battery bank, the system uses solar energy to run daytime loads, keeps batteries charged for outage readiness, and exports surplus generation to the utility grid where DISCOM net metering permits.',
      'When a grid outage occurs, the hybrid inverter automatically isolates from the grid and switches critical loads (such as Wi-Fi, lighting, refrigeration, home office equipment, or medical devices) to battery + solar power in milliseconds.',
    ],
    idealFor: [
      'Homes and villas in cities or towns facing intermittent grid outages or voltage fluctuations',
      'Home offices, clinics, server rooms, and boutique hospitality spaces needing uninterrupted power',
      'Energy-conscious homeowners preparing for time-of-day (ToD) electricity tariffs',
    ],
    keyComponents: [
      {
        name: 'Intelligent Hybrid Inverter',
        description: 'Manages solar PV, battery charging/discharging, critical backup circuits, and grid export simultaneously.',
      },
      {
        name: 'High-Cycle Lithium (LiFePO4) Battery Bank',
        description: 'Compact wall-mounted or rack-mounted storage with integrated BMS communication to the inverter.',
      },
      {
        name: 'Split Essential / Non-Essential Distribution Board',
        description: 'Ensures backup storage serves critical loads first during extended power cuts.',
      },
      {
        name: 'Smart Energy Meter & App Controls',
        description: 'Allows configuring reserve State-of-Charge (SoC) thresholds and tracking real-time energy flows.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Grid Outage Continuity',
        details: 'Automatic switchover to battery + solar for critical loads',
        guidance: 'Essential circuits stay powered even when the local utility line drops',
      },
      {
        parameter: 'Net-Metering Compatibility',
        details: 'Supported subject to state DISCOM approval of hybrid inverter standards',
        guidance: 'Confirm DISCOM hybrid net-metering guidelines prior to procurement',
      },
      {
        parameter: 'Investment Comparison',
        details: 'Higher upfront cost than on-grid due to hybrid inverter & lithium storage',
        guidance: 'Delivers resilience + bill reduction rather than pure payback alone',
      },
      {
        parameter: 'Expandability',
        details: 'Modular lithium battery blocks allow adding backup kWh capacity later',
        guidance: 'Plan inverter kW rating for future battery or EV needs',
      },
    ],
    processSteps: [
      { title: 'Critical vs. Total Load Mapping', detail: 'Separate essential blackout circuits from heavy non-essential appliances.' },
      { title: 'Hybrid Inverter & Storage Sizing', detail: 'Select compliant hybrid inverter capacity and right-sized kWh lithium storage.' },
      { title: 'Sub-Panel Wiring & Commissioning', detail: 'Install dedicated backup distribution board, earthing, and BMS communications.' },
      { title: 'Failover Simulation & Handover', detail: 'Verify seamless grid-failure switchover and configure reserve battery settings.' },
    ],
    verificationNote:
      'DISCOM approval of hybrid inverters for net metering and residential subsidy eligibility varies by state and scheme guidelines; verify current rules before ordering hardware.',
    faqs: [
      {
        question: 'How is a hybrid solar system different from an on-grid system with a regular home inverter?',
        answer:
          'A true hybrid solar inverter integrates solar PV generation, lithium storage, and grid export in one unified architecture, allowing solar panels to continue charging batteries and powering loads even during a daytime grid outage.',
      },
      {
        question: 'Can I install a hybrid-ready inverter now and add batteries later?',
        answer:
          'Yes. Selecting a battery-ready hybrid inverter allows operating grid-tied initially and adding compatible lithium battery modules later as outage needs or time-of-day tariffs evolve.',
      },
    ],
    seo: {
      title: 'Hybrid Solar Systems in India — Net Metering with Battery Backup',
      description:
        'Explore hybrid solar systems in India combining grid export bill savings with seamless lithium battery backup during power cuts. Engineered by SUNVERA SOLAR.',
      keywords: [
        'hybrid solar systems',
        'hybrid solar inverter with lithium battery India',
        'solar with battery backup and net metering',
      ],
    },
    defaultEnquiryService: 'Hybrid Solar Systems',
  },
  {
    slug: 'solar-panel-installation',
    path: '/services/solar-panel-installation',
    shortTitle: 'Solar Panel Installation',
    title: 'Solar Panel Installation',
    subtitle: 'End-to-end engineering, procurement, and precision installation (EPC) built to Indian electrical safety codes and structural durability standards.',
    category: 'Lifecycle & Policy Services',
    image: BRAND_IMAGES.topconCloseup,
    imageAlt: 'Macro architectural close-up of N-Type TOPCon solar module cells clamped to precision anodized aluminum rails',
    featuredOnHome: false,
    summary:
      'Precision-engineered solar EPC covering structural design, shadow optimization, neat cabling, earthing, lightning protection, and full commissioning documentation.',
    overviewParagraphs: [
      'A solar power plant is a 25-year infrastructure asset, and installation workmanship directly determines long-term generation yield, roof safety, and electrical reliability. Even top-tier solar modules underperform if installed with improper tilt, poor crimping, undersized DC cables, or weak earthing.',
      'SUNVERA SOLAR follows a disciplined engineering and commissioning checklist—from corrosion-resistant mounting fabrication and UV-stabilized cable routing to torque-checked fasteners, insulation resistance testing, and complete as-built documentation.',
    ],
    idealFor: [
      'Homeowners, commercial developers, and industrial plants seeking turnkey solar EPC',
      'Architects and builders integrating rooftop solar into new construction projects',
      'Property owners upgrading legacy installations with higher-efficiency modules and safety compliance',
    ],
    keyComponents: [
      {
        name: 'Site-Specific Mounting Engineering',
        description: 'Wind-speed compliant tilt and orientation structures (RCC elevated, flush, ballast, or metal-shed clamping).',
      },
      {
        name: 'TUV-Rated Solar DC Cabling & MC4 Termination',
        description: 'Double-insulated UV-resistant cables routed in sealed conduits or perforated cable trays—never left loose on roofs.',
      },
      {
        name: 'Dedicated Earthing & Lightning Arrestor',
        description: 'Separate DC, AC, and lightning arrestor earthing pits measured for low earth-resistance values.',
      },
      {
        name: 'Commissioning & As-Built Documentation',
        description: 'Single-line diagrams, module serial number records, warranty documents, and test reports handed over on completion.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Optimal Tilt Orientation (India)',
        details: 'True South facing at tilt roughly matching local latitude (typically 10°–25°)',
        guidance: 'Adjusted for wind load, self-cleaning rain runoff, and roof geometry',
      },
      {
        parameter: 'Safety Standards Reference',
        details: 'Aligned with CEA (Technical Standards for Connectivity) & IS/IEC electrical safety practices',
        guidance: 'Specific statutory inspections apply by state and kW capacity',
      },
      {
        parameter: 'Typical Residential Execution Window',
        details: 'Physical installation commonly completed in 2–5 working days after material delivery',
        guidance: 'DISCOM feasibility and net-metering timelines vary by utility',
      },
      {
        parameter: 'Quality Handover Pack',
        details: 'String voltage/current checks, earthing readings, and monitoring portal onboarding',
        guidance: 'Ensures verifiable baseline performance from Day 1',
      },
    ],
    processSteps: [
      { title: 'Technical Site Survey', detail: 'Measure roof dimensions, shade obstacles, cable drop path, and main distribution board.' },
      { title: 'Engineering Drawing Sign-Off', detail: 'Approve layout, structure height, earthing pit locations, and bill of materials.' },
      { title: 'Mechanical & Electrical Installation', detail: 'Anchored structure erection, module mounting, DC/AC cabling, and protection gear.' },
      { title: 'Testing, Net Metering & Handover', detail: 'Pre-commissioning electrical tests, DISCOM coordination, and owner walkthrough.' },
    ],
    verificationNote:
      'Applicable CEA regulations, DISCOM connectivity standards, and municipal building height norms vary by locality and should be confirmed during site engineering.',
    faqs: [
      {
        question: 'How do you ensure solar mounting structures withstand Indian monsoon winds?',
        answer:
          'Mounting structures are designed using hot-dip galvanized steel or structural anodized aluminum with appropriate purlin spans, anchor bolts or concrete footings, and bracing tailored to regional wind zones.',
      },
      {
        question: 'What documents should I receive after solar panel installation?',
        answer:
          'You should receive the final invoice, module and inverter manufacturer warranty certificates, single-line electrical diagram (SLD), commissioning test readings, and DISCOM net-metering agreement copies.',
      },
    ],
    seo: {
      title: 'Solar Panel Installation in India — Turnkey Solar EPC Services',
      description:
        'Professional solar panel installation across India by SUNVERA SOLAR. Quality mounting structures, safe DC/AC cabling, earthing, testing, and commissioning documentation.',
      keywords: [
        'solar panel installation in India',
        'rooftop solar EPC company',
        'solar panel installation process',
      ],
    },
    defaultEnquiryService: 'Solar Panel Installation',
  },
  {
    slug: 'solar-maintenance-amc',
    path: '/services/solar-maintenance-amc',
    shortTitle: 'Solar Maintenance & AMC',
    title: 'Solar Maintenance and AMC',
    subtitle: 'Preventive operations, module cleaning, thermographic diagnostics, and Annual Maintenance Contracts (AMC) to protect solar generation yield.',
    category: 'Lifecycle & Policy Services',
    image: BRAND_IMAGES.maintenance,
    imageAlt: 'Trained solar maintenance technician performing soft-water cleaning on gleaming rooftop monocrystalline solar panels',
    featuredOnHome: true,
    summary:
      'Dust accumulation, loose terminations, or unnoticed inverter faults can quietly reduce output by 15–30%. Keep your plant performing safely with structured AMC care.',
    overviewParagraphs: [
      'While solar photovoltaic systems have no moving parts, Indian dust levels, bird droppings, pollen, monsoon humidity, and summer thermal cycling gradually impact output and connection integrity. Regular preventive maintenance protects both electricity savings and electrical safety.',
      'SUNVERA SOLAR offers flexible Annual Maintenance Contracts (AMC) and one-time health audits for residential, commercial, and industrial plants—including systems originally installed by third-party vendors.',
    ],
    idealFor: [
      'Commercial buildings and industrial plants seeking guaranteed uptime and clean generation reports',
      'Housing societies and homeowners wanting hassle-free scheduled cleaning and checkups',
      'Owners of existing solar plants experiencing lower-than-expected kWh generation or inverter alarms',
    ],
    keyComponents: [
      {
        name: 'Scheduled Soft-Water Panel Cleaning',
        description: 'Non-abrasive cleaning at low-irradiance hours to avoid thermal glass shock and remove dust/soiling losses.',
      },
      {
        name: 'Electrical & Torque Health Checks',
        description: 'Inspection of MC4 connectors, DCDB/ACDB terminals, SPDs, fuses, earthing resistance, and inverter ventilation.',
      },
      {
        name: 'String Performance & Fault Diagnostics',
        description: 'Comparing string voltages/currents and reviewing inverter logs to identify shading, hotspot, or module degradation issues.',
      },
      {
        name: 'Preventive Maintenance Reports',
        description: 'Clear visit reports summarizing generation trends, corrective actions taken, and safety observations.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Recommended Cleaning Cadence',
        details: 'Typically every 15–30 days depending on local dust, trees, and industrial pollution',
        guidance: 'Dry dusty summers require more frequent cleaning than monsoon months',
      },
      {
        parameter: 'Preventive Technical Visits',
        details: 'Quarterly or semi-annual electrical, structural, and earthing inspections',
        guidance: 'Monthly or on-site O&M options available for large industrial installations',
      },
      {
        parameter: 'Third-Party Plant Audits',
        details: 'Available for existing solar installations needing troubleshooting or revamping',
        guidance: 'Includes inverter error diagnosis, wiring cleanup, and yield restoration plan',
      },
      {
        parameter: 'Warranty Coordination Support',
        details: 'Assistance documenting component faults for OEM warranty claim submissions',
        guidance: 'Subject to original manufacturer warranty validity and proof of purchase',
      },
    ],
    processSteps: [
      { title: 'Baseline Plant Health Audit', detail: 'Inspect existing panels, inverter logs, cabling, earthing, and generation history.' },
      { title: 'Custom AMC Plan Selection', detail: 'Choose scheduled cleaning, technical preventive maintenance, and response SLAs.' },
      { title: 'Scheduled Servicing & Monitoring', detail: 'Execute planned visits with photographic checklists and electrical readings.' },
      { title: 'Performance Review Reporting', detail: 'Receive clear periodic summaries of generation output and plant health.' },
    ],
    verificationNote:
      'Performance improvement from maintenance depends on baseline soiling, component age, and hardware condition. AMC packages cover specified service scopes outlined in the written service agreement.',
    faqs: [
      {
        question: 'How often should solar panels be cleaned in India?',
        answer:
          'In most Indian urban and industrial zones, cleaning solar panels every 15 to 30 days using clean, low-TDS water and a soft non-abrasive wiper helps prevent dust and bird-dropping hotspots.',
      },
      {
        question: 'Can SUNVERA SOLAR maintain a solar system installed by another company?',
        answer:
          'Yes. We begin with a baseline health and safety audit to document existing equipment, wiring condition, and inverter status before onboarding the plant onto an AMC plan.',
      },
    ],
    seo: {
      title: 'Solar Panel Maintenance & AMC Services in India',
      description:
        'Protect solar generation and electrical safety with structured Solar Panel Maintenance and Annual Maintenance Contracts (AMC) across India from SUNVERA SOLAR.',
      keywords: [
        'solar panel maintenance',
        'solar AMC services India',
        'solar plant O&M',
        'solar panel cleaning and inspection',
      ],
    },
    defaultEnquiryService: 'Solar Maintenance & AMC',
  },
  {
    slug: 'solar-water-pumps',
    path: '/services/solar-water-pumps',
    shortTitle: 'Solar Water Pumps',
    title: 'Solar Water Pumps',
    subtitle: 'Dependable daytime solar-powered surface and submersible pumping systems for Indian agriculture, farms, orchards, and rural water supply.',
    category: 'By System Architecture',
    image: BRAND_IMAGES.agriculture,
    imageAlt: 'Sunlit Indian agricultural farm with ground-mounted solar array powering a clean irrigation water stream',
    featuredOnHome: true,
    summary:
      'Replace unpredictable night-time grid supply and expensive diesel pump fuel with clean, low-maintenance AC or DC solar irrigation systems.',
    overviewParagraphs: [
      'Reliable daytime irrigation is vital for agricultural productivity. Solar water pumping systems convert sunlight directly into mechanical water flow using a dedicated solar PV array and Variable Frequency Drive (VFD) or DC pump controller—requiring no batteries and no diesel fuel.',
      'SUNVERA SOLAR helps farmers, agricultural estates, and rural water projects select accurately sized surface or submersible pumps based on total dynamic head (TDH), borewell depth, daily water volume requirements, and irrigation method (drip, sprinkler, or flood).',
    ],
    idealFor: [
      'Agricultural farms, orchards, vineyards, and plantations seeking reliable daytime irrigation',
      'Farms currently relying on costly diesel generators or erratic rural grid supply',
      'Livestock farms, community drinking-water schemes, and institutional campuses with borewells',
    ],
    keyComponents: [
      {
        name: 'Ground-Mounted Galvanized PV Array',
        description: 'Fixed-tilt or manual seasonal-tracking structures engineered for open-field wind durability.',
      },
      {
        name: 'Solar Pump Controller / VFD with Dry-Run Protection',
        description: 'Tracks maximum solar power throughout the day and protects the motor against dry-run, overload, and voltage surges.',
      },
      {
        name: 'High-Efficiency DC or AC Submersible / Surface Pump',
        description: 'Matched precisely to borewell depth, static water level, pipe friction, and required litres per day (LPD).',
      },
      {
        name: 'Earthing, Lightning Protection & Weatherproof Enclosure',
        description: 'Built for rugged outdoor agricultural environments across Indian heat and monsoon conditions.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Common Pump Ratings',
        details: '2 HP, 3 HP, 5 HP, 7.5 HP, and 10 HP (larger institutional options available)',
        guidance: 'Selected from total dynamic head (metres) and required daily discharge',
      },
      {
        parameter: 'Pump Types Supported',
        details: 'DC/AC Submersible (borewells) and Surface Centrifugal / Monoblock (open wells & ponds)',
        guidance: 'Surface pumps suit shallow suction heads; submersible suits deep borewells',
      },
      {
        parameter: 'Battery Required?',
        details: 'No — water is pumped during daylight directly to fields or overhead storage tanks',
        guidance: 'Storing water in a tank is far more economical than storing electricity in batteries',
      },
      {
        parameter: 'Government Scheme Context',
        details: 'PM-KUSUM scheme provides state-administered support for eligible Indian farmers',
        guidance: 'Eligibility, vendor empanelment, and subsidy shares must be verified on official state/MNRE portals',
      },
    ],
    processSteps: [
      { title: 'Water Source & Head Assessment', detail: 'Evaluate borewell depth, water table level, delivery pipe length, and daily water requirement.' },
      { title: 'Pump & Array Sizing', detail: 'Match HP rating, pump curve, controller type, and PV wattage to peak irrigation demand.' },
      { title: 'Civil Foundation & Installation', detail: 'Cast concrete array footings, lower pump assembly safely, and wire controller & earthing.' },
      { title: 'Discharge Testing & Training', detail: 'Verify daytime water discharge flow and demonstrate controller diagnostics and panel cleaning.' },
    ],
    verificationNote:
      'PM-KUSUM component eligibility, beneficiary selection, and state-wise subsidy percentages are managed exclusively by MNRE and designated state nodal agencies and must be verified on official government portals.',
    faqs: [
      {
        question: 'Can a solar water pump work with drip irrigation systems?',
        answer:
          'Yes. Solar pumps pair very effectively with drip and sprinkler irrigation when pressure head requirements are factored into the pump curve sizing.',
      },
      {
        question: 'What happens on cloudy days or at night?',
        answer:
          'Water flow scales with available sunlight during the day. For night or cloudy-day water access, farmers typically pump into an elevated storage tank or farm pond during sunny hours, or opt for a hybrid solar + grid/AC changeover controller where grid supply exists.',
      },
    ],
    seo: {
      title: 'Solar Water Pumps in India — Agricultural & Borewell Solar Pumping',
      description:
        'Explore AC and DC submersible and surface solar water pumps for Indian agriculture. Learn about HP sizing, drip irrigation compatibility, and PM-KUSUM context with SUNVERA SOLAR.',
      keywords: [
        'solar water pumps India',
        'agricultural solar pump system',
        'submersible solar water pump',
        'PM KUSUM solar pump guidance',
      ],
    },
    defaultEnquiryService: 'Solar Water Pumps',
  },
  {
    slug: 'government-subsidy',
    path: '/services/government-subsidy',
    shortTitle: 'Government Subsidy Assistance',
    title: 'Government Subsidy Assistance',
    subtitle: 'Transparent guidance on Indian residential rooftop solar subsidy frameworks, including PM Surya Ghar: Muft Bijli Yojana eligibility and portal steps.',
    category: 'Lifecycle & Policy Services',
    image: BRAND_IMAGES.subsidyPergola,
    imageAlt: 'Contemporary Indian family home terrace featuring an elevated architectural solar pergola structure',
    featuredOnHome: false,
    summary:
      'Navigate rooftop solar subsidy eligibility, DCR module requirements, National Portal registration, and DISCOM net-metering documentation with clear, factual guidance.',
    overviewParagraphs: [
      'To accelerate clean energy adoption, the Government of India and state agencies offer structured financial incentives for eligible residential rooftop solar installations—most notably under the PM Surya Ghar: Muft Bijli Yojana (administered by the Ministry of New and Renewable Energy, MNRE).',
      'SUNVERA SOLAR provides transparent, step-by-step informational assistance to help homeowners understand scheme criteria, required documents, domestic content requirement (DCR) module rules, and inspection stages. We never guarantee or promise subsidy approval, as final sanction and Direct Benefit Transfer (DBT) disbursement are determined solely by official government portals and local DISCOM authorities.',
    ],
    idealFor: [
      'Indian homeowners installing a new grid-connected residential rooftop solar system',
      'Group Housing Societies (GHS) and Resident Welfare Associations (RWA) evaluating common-area solar incentives',
      'Families wanting clarity on official portal documentation before placing a solar order',
    ],
    keyComponents: [
      {
        name: 'Eligibility & Scheme Verification',
        description: 'Checking domestic electricity connection status, roof ownership, and whether a prior rooftop subsidy was availed.',
      },
      {
        name: 'DCR Module Compliance Awareness',
        description: 'Subsidized residential installations under MNRE schemes require Domestic Content Requirement (DCR) solar cells and modules from approved lists.',
      },
      {
        name: 'National Portal & DISCOM Workflow Guidance',
        description: 'Understanding registration on pmsuryaghar.gov.in, technical feasibility approval, installation upload, and net-metering commissioning.',
      },
      {
        name: 'Documentation Readiness Checklist',
        description: 'Ensuring electricity bill consumer number, Aadhaar-linked bank account, and roof details match DISCOM records to prevent delays.',
      },
    ],
    technicalSpecs: [
      {
        parameter: 'Indicative Scheme Reference (PM Surya Ghar)',
        details: 'Historically referenced up to ₹30,000 (1 kW), ₹60,000 (2 kW), and ₹78,000 (3 kW & above) for eligible residential households',
        guidance: 'MUST be verified on pmsuryaghar.gov.in for current active slabs and terms',
      },
      {
        parameter: 'Eligible System Architecture',
        details: 'Grid-connected residential rooftop solar systems using compliant DCR modules',
        guidance: 'Commercial, industrial, and pure off-grid systems are outside residential CFA slabs',
      },
      {
        parameter: 'Disbursement Mechanism',
        details: 'Direct Benefit Transfer (DBT) to the beneficiary bank account post DISCOM commissioning',
        guidance: 'Processing timelines are controlled by MNRE / portal / DISCOM workflows',
      },
      {
        parameter: 'Vendor Requirement Notice',
        details: 'Subsidy claims require execution through officially registered / empanelled vendors on the National Portal',
        guidance: 'Always confirm live empanelment status directly on the official government portal',
      },
    ],
    processSteps: [
      { title: 'Verify Eligibility on Official Portal', detail: 'Review current MNRE scheme norms on pmsuryaghar.gov.in with your state and DISCOM consumer number.' },
      { title: 'DISCOM Technical Feasibility', detail: 'Apply for feasibility approval confirming allowed kW capacity against sanctioned load.' },
      { title: 'Compliant Installation & Inspection', detail: 'Install approved DCR modules and compliant inverter, then submit plant details for DISCOM inspection.' },
      { title: 'Net Meter & DBT Subsidy Claim', detail: 'Once the commissioning certificate is issued by DISCOM, submit bank details on the portal for official subsidy processing.' },
    ],
    verificationNote:
      'Important Disclaimer: Government solar subsidy amounts, eligibility conditions, vendor empanelment criteria, and state top-up schemes are subject to revision by MNRE and respective state agencies. All figures shown are indicative educational references only and must be verified against official government notifications at https://pmsuryaghar.gov.in and https://mnre.gov.in. SUNVERA SOLAR does not promise or guarantee subsidy approval.',
    faqs: [
      {
        question: 'Are commercial or industrial solar installations eligible for PM Surya Ghar subsidy?',
        answer:
          'No. PM Surya Ghar central financial assistance (CFA) targets residential households and eligible Group Housing Societies/RWAs for common facilities. Commercial and industrial entities may instead evaluate accelerated depreciation and operational tariff savings with their tax advisors.',
      },
      {
        question: 'Can I claim a government subsidy if I install an off-grid battery system at home?',
        answer:
          'Under standard PM Surya Ghar guidelines, central subsidy support applies to grid-connected rooftop solar systems with net metering and compliant DCR panels. Always verify current guidelines on the official portal before deciding.',
      },
    ],
    seo: {
      title: 'Solar Subsidy in India — PM Surya Ghar Assistance & Eligibility Guide',
      description:
        'Understand solar subsidy in India including PM Surya Ghar: Muft Bijli Yojana eligibility, DCR module rules, and application steps. Factual guidance from SUNVERA SOLAR.',
      keywords: [
        'solar subsidy in India',
        'PM Surya Ghar Muft Bijli Yojana guide',
        'rooftop solar subsidy eligibility India',
      ],
    },
    defaultEnquiryService: 'Government Subsidy Assistance',
  },
];

export function getServiceBySlug(slug: string): SolarService | undefined {
  return SOLAR_SERVICES.find((s) => s.slug === slug);
}

export function getServiceByPath(path: string): SolarService | undefined {
  return SOLAR_SERVICES.find((s) => s.path === path);
}
