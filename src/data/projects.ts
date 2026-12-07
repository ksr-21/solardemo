import { BRAND_IMAGES } from '../config/siteConfig';

export interface SampleProject {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial';
  location: string;
  capacity: string;
  systemType: string;
  description: string;
  scopeHighlights: string[];
  image: string;
  imageAlt: string;
  isSample: true;
}

export interface SampleTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  segment: 'Residential' | 'Commercial' | 'Industrial';
  isSample: true;
}

/**
 * Clearly labelled sample placeholder projects illustrating SUNVERA SOLAR's target project
 * segments and engineering scope. Replace with verified completed project case studies prior to launch.
 */
export const SAMPLE_PROJECTS: SampleProject[] = [
  {
    id: 'sample-res-villa',
    title: 'Contemporary Villa Rooftop Array',
    category: 'Residential',
    location: 'Sample Concept · Western India',
    capacity: '8 kW (Sample Spec)',
    systemType: 'On-Grid Rooftop Solar',
    description:
      'Sample residential architecture concept showcasing a low-profile monocrystalline array engineered to preserve terrace aesthetics while offsetting household air-conditioning and EV charging loads.',
    scopeHighlights: [
      'Anodized flush mounting rails',
      'Bi-directional net-metering ready',
      'String-level mobile generation monitoring',
    ],
    image: BRAND_IMAGES.residential,
    imageAlt: 'Sample residential rooftop solar panel installation on a modern Indian home terrace',
    isSample: true,
  },
  {
    id: 'sample-com-campus',
    title: 'Corporate Office Rooftop Plant',
    category: 'Commercial',
    location: 'Sample Concept · Metropolitan India',
    capacity: '120 kW (Sample Spec)',
    systemType: 'Commercial On-Grid + DG Sync',
    description:
      'Sample commercial rooftop layout demonstrating orderly PV row alignment around rooftop HVAC corridors, designed to offset peak daytime commercial electricity tariffs.',
    scopeHighlights: [
      'Multi-MPPT commercial string inverters',
      'Dedicated maintenance walkways & lifelines',
      'SCADA generation dashboard integration',
    ],
    image: BRAND_IMAGES.commercial,
    imageAlt: 'Sample commercial rooftop solar array on a modern concrete and glass corporate building',
    isSample: true,
  },
  {
    id: 'sample-ind-facility',
    title: 'Manufacturing Facility Shed Solar Plant',
    category: 'Industrial',
    location: 'Sample Concept · Industrial Corridor, India',
    capacity: '500 kW (Sample Spec)',
    systemType: 'Industrial Captive Rooftop',
    description:
      'Sample industrial metal-shed solar plant design illustrating symmetrical panel blocks, safety walkways, and HT/LT electrical synchronization for continuous daytime manufacturing.',
    scopeHighlights: [
      'Non-penetrating leak-proof roof clamping',
      'FRP walkways & dedicated cleaning waterlines',
      'CEIG & protection-relay compliant SLD',
    ],
    image: BRAND_IMAGES.industrial,
    imageAlt: 'Sample industrial solar power plant on a large modern manufacturing facility roof',
    isSample: true,
  },
  {
    id: 'sample-res-hybrid',
    title: 'Architectural Residence Hybrid System',
    category: 'Residential',
    location: 'Sample Concept · Southern India',
    capacity: '10 kW + 15 kWh LFP (Sample Spec)',
    systemType: 'Hybrid Solar with Lithium Storage',
    description:
      'Sample architectural residence combining daytime solar export with seamless lithium battery backup for uninterrupted power to essential home circuits during grid fluctuations.',
    scopeHighlights: [
      'Seamless millisecond backup switchover',
      'Compact wall-mounted LiFePO4 storage',
      'Split critical-load distribution board',
    ],
    image: BRAND_IMAGES.hybrid,
    imageAlt: 'Sample hybrid solar inverter and modular wall-mounted lithium-iron-phosphate storage bank',
    isSample: true,
  },
  {
    id: 'sample-agri-pump',
    title: 'Agricultural Estate Solar Pumping Array',
    category: 'Industrial',
    location: 'Sample Concept · Central India',
    capacity: '7.5 HP Solar Pump (Sample Spec)',
    systemType: 'Off-Grid Agricultural Solar Pumping',
    description:
      'Sample ground-mounted solar pumping deployment designed to deliver consistent daytime irrigation water without diesel generator dependency.',
    scopeHighlights: [
      'Hot-dip galvanized ground mounting',
      'VFD controller with dry-run protection',
      'Drip & channel irrigation compatible',
    ],
    image: BRAND_IMAGES.agriculture,
    imageAlt: 'Sample ground-mounted solar photovoltaic array powering agricultural farm irrigation',
    isSample: true,
  },
  {
    id: 'sample-com-amc',
    title: 'Commercial Plant Audit & AMC Revamp',
    category: 'Commercial',
    location: 'Sample Concept · Northern India',
    capacity: '250 kW (Sample Scope)',
    systemType: 'Preventive O&M & Performance Audit',
    description:
      'Sample maintenance engagement demonstrating string diagnostics, earthing verification, connector remediation, and structured soft-water cleaning schedules.',
    scopeHighlights: [
      'String IV & insulation diagnostics',
      'Scheduled bi-weekly soft-water cleaning',
      'Quarterly electrical torque & earthing audit',
    ],
    image: BRAND_IMAGES.maintenance,
    imageAlt: 'Sample solar maintenance technician cleaning rooftop monocrystalline photovoltaic panels at sunrise',
    isSample: true,
  },
];

/**
 * Clearly labelled sample placeholder testimonials demonstrating layout structure.
 * Must be replaced with genuine, verified customer reviews before production publishing.
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-t1',
    quote:
      'Sample placeholder testimonial: The consultation clearly explained our roof shadow zones, expected seasonal generation, and DISCOM net-metering timeline before we committed to the installation.',
    name: 'Sample Homeowner Profile',
    role: 'Residential Rooftop Client (Placeholder)',
    location: 'India · Replace with verified customer review',
    segment: 'Residential',
    isSample: true,
  },
  {
    id: 'sample-t2',
    quote:
      'Sample placeholder testimonial: Having transparent component specifications, clean cable routing, and scheduled maintenance documentation made evaluating commercial rooftop solar straightforward for our operations team.',
    name: 'Sample Operations Director',
    role: 'Commercial Facility Manager (Placeholder)',
    location: 'India · Replace with verified customer review',
    segment: 'Commercial',
    isSample: true,
  },
  {
    id: 'sample-t3',
    quote:
      'Sample placeholder testimonial: Their engineering team prioritized roof-sheet integrity and electrical safety compliance during planning, giving our factory leadership confidence throughout execution.',
    name: 'Sample Plant Head',
    role: 'Industrial Manufacturing Client (Placeholder)',
    location: 'India · Replace with verified customer review',
    segment: 'Industrial',
    isSample: true,
  },
];
