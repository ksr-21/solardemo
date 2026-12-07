import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { SmartImage } from '../components/SmartImage';
import { SolarCalculator } from '../components/SolarCalculator';
import { SolarArray3D } from '../components/SolarArray3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { BRAND_IMAGES } from '../config/siteConfig';
import { SOLAR_SERVICES } from '../data/services';
import { SAMPLE_PROJECTS, SAMPLE_TESTIMONIALS } from '../data/projects';
import { BLOG_ARTICLES } from '../data/blogArticles';
import { FAQ_ITEMS } from '../data/faqs';

const TRUST_PILLARS = [
  {
    number: '01.',
    title: 'Quality Solar Solutions',
    description:
      'High-efficiency PV modules, grid-compliant inverters, and corrosion-resistant structures selected for Indian climates.',
  },
  {
    number: '02.',
    title: 'Professional Installation',
    description:
      'Safety-first mechanical mounting, clean DC/AC cable routing, earthing, and thorough pre-commissioning testing.',
  },
  {
    number: '03.',
    title: 'Energy Cost Optimization',
    description:
      'Data-driven plant sizing matched to actual 12-month utility bills, shadow maps, and local tariff structures.',
  },
  {
    number: '04.',
    title: 'Reliable After-Sales Support',
    description:
      'Structured monitoring guidance, preventive maintenance plans, and responsive technical assistance post-handover.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Customized Solar Solutions',
    body: 'Every property has unique roof geometry, shade patterns, and tariff slabs. We engineer each plant to your site rather than pushing one-size-fits-all kits.',
  },
  {
    title: 'Professional Consultation',
    body: 'Receive clear, factual guidance on on-grid, off-grid, and hybrid options—including honest trade-offs on payback and grid outage backup.',
  },
  {
    title: 'Quality-Focused Installations',
    body: 'Roof waterproofing care, UV-stabilized conduits, AC/DC surge protection, and dedicated earthing pits built for multi-decade reliability.',
  },
  {
    title: 'Transparent Project Planning',
    body: 'Written Bill of Materials specifying module technology, inverter details, warranty documentation, and realistic DISCOM timelines.',
  },
  {
    title: 'Long-Term Maintenance Support',
    body: 'Preventive cleaning schedules, electrical health checks, and Annual Maintenance Contracts (AMC) designed to preserve kWh generation.',
  },
  {
    title: 'Energy Savings Opportunities',
    body: 'Offset daytime residential, commercial, and industrial electricity expenses while planning sustainably for rising future energy demand.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    detail: 'Share your location, property type, and approximate monthly electricity bill online or by phone.',
  },
  {
    step: '02',
    title: 'Schedule a Consultation',
    detail: 'Review system architectures (on-grid, off-grid, or hybrid), net metering, and subsidy rules with our team.',
  },
  {
    step: '03',
    title: 'Site Assessment',
    detail: 'Technical inspection of rooftop area, shadow zones, structural stability, and electrical panel tie-in.',
  },
  {
    step: '04',
    title: 'Customized Solar Proposal',
    detail: 'Receive an itemized Bill of Materials, conservative generation estimate, and clear project schedule.',
  },
  {
    step: '05',
    title: 'Installation and Support',
    detail: 'Precision execution, safety testing, DISCOM net-meter coordination, and long-term maintenance care.',
  },
];

export function HomePage() {
  const featuredSolutions = SOLAR_SERVICES.filter((s) => s.featuredOnHome);
  const featuredProjects = SAMPLE_PROJECTS.slice(0, 3);
  const recentArticles = BLOG_ARTICLES.slice(0, 3);
  const homeFaqs = FAQ_ITEMS.filter((f) => f.featuredOnHome);

  return (
    <div>
      {/* SECTION 2 — HERO SECTION */}
      <section className="relative bg-white border-b border-[#202720]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs sm:text-sm font-medium text-[#C6A15B] mb-4">
                SUNVERA SOLAR · India Nationwide & International Enquiries
              </p>

              <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.35rem,4.3vw,3.85rem)] font-medium tracking-tight leading-[1.08] text-[#202720] max-w-2xl">
                Power Your Future with Smarter Solar Energy.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#525B52] max-w-xl">
                Discover reliable, efficient and sustainable solar energy solutions for homes, businesses and industries across India.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?mode=consultation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors whitespace-nowrap"
                >
                  <span>Get a Free Solar Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/#solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#202720] border border-[#202720]/20 hover:border-[#14532D] hover:text-[#14532D] transition-colors whitespace-nowrap"
                >
                  <span>Explore Our Solutions</span>
                </Link>
              </div>

              <div className="mt-10 pt-6 border-t border-[#202720]/10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-2 text-xs text-[#525B52]">
                <span>Residential · Commercial · Industrial</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#202720]/30">
                  /
                </span>
                <span>On-Grid, Off-Grid & Hybrid EPC</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#202720]/30">
                  /
                </span>
                <Link to="/calculator" className="text-[#14532D] font-medium hover:underline underline-offset-4">
                  Estimate Savings in INR / USD
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <Tilt3DCard maxTilt={3} className="h-full">
                <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] border border-[#202720]/10 overflow-hidden bg-[#F8F7F2]">
                  <SmartImage
                    src={BRAND_IMAGES.hero}
                    alt="Contemporary Indian residence with sleek all-black monocrystalline rooftop solar array at golden hour"
                    priority
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1E14]/95 via-[#0D1E14]/70 to-transparent pt-14 px-6 pb-6 sm:px-7 sm:pb-7">
                    <p className="text-xs text-[#E7CC93] font-medium">Architectural Solar Integration</p>
                    <p className="text-sm text-white mt-1 max-w-md leading-snug">
                      Clean rooftop engineering crafted for residential estates, commercial campuses, and industrial plants.
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — TRUST AND VALUE PROPOSITION */}
      <section aria-label="Core Value Propositions" className="bg-[#F8F7F2] border-b border-[#202720]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.title} className="space-y-2.5">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6A15B] font-medium">
                  {pillar.number}
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#525B52]">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR SOLUTIONS */}
      <section id="solutions" className="bg-white py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C6A15B] mb-3">Our Solutions</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                Engineered Solar Systems for Every Scale and Grid Profile
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <Link
                to="/services/solar-panel-installation"
                className="text-[#14532D] font-medium hover:underline underline-offset-4"
              >
                Turnkey Installation EPC
              </Link>
              <span aria-hidden="true" className="text-[#202720]/25">
                /
              </span>
              <Link
                to="/services/government-subsidy"
                className="text-[#14532D] font-medium hover:underline underline-offset-4"
              >
                Subsidy Assistance
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSolutions.map((service) => (
              <Tilt3DCard key={service.slug} maxTilt={4.5} className="h-full">
                <Link
                  to={service.path}
                  className="group h-full flex flex-col bg-white border border-[#202720]/10 hover:border-[#14532D]/40 transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F2] border-b border-[#202720]/8">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.shortTitle}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#525B52] mb-2">{service.category}</p>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] group-hover:text-[#14532D] transition-colors">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">{service.summary}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#202720]/8 flex items-center justify-between text-xs font-medium text-[#14532D]">
                      <span>Explore Solution</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHY CHOOSE SUNVERA SOLAR? */}
      <section className="bg-[#F8F7F2] py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs font-medium text-[#C6A15B] mb-3">Why Choose SUNVERA SOLAR</p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                  Disciplined Engineering Over Short-Term Sales Promises
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525B52]">
                  A solar power plant is a multi-decade energy asset. We focus on transparent specifications, roof safety, and realistic generation forecasts so your decision rests on verifiable facts.
                </p>
              </div>

              <div className="aspect-[4/3] border border-[#202720]/10 overflow-hidden bg-white">
                <SmartImage
                  src={BRAND_IMAGES.engineering}
                  alt="Solar project engineer inspecting photovoltaic panels and mounting connections"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 content-center">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <div key={item.title} className="pt-5 border-t border-[#202720]/12">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6A15B]">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] mt-1.5">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525B52]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — HOW IT WORKS */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-[#C6A15B] mb-3">How It Works</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
              Five Structured Steps From Enquiry to Clean Power
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <li
                key={item.step}
                className="p-6 bg-[#F8F7F2]/70 border border-[#202720]/10 flex flex-col justify-between"
              >
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-2xl font-medium text-[#14532D] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[#202720] mt-4">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 6B — INTERACTIVE 3D ARCHITECTURAL SOLAR VISUALIZER */}
      <section id="solar-3d" className="bg-[#F8F7F2] py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C6A15B] mb-3">Interactive 3D Solar Engineering</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                Explore Rooftop Orientation & Sun-Path Geometry in 3D
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525B52]">
                Orbit our 3D Indian villa pavilion, sweep the sun across the southern sky, and adjust module tilt angles to see how true-south engineering shapes indicative energy capture throughout the day.
              </p>
            </div>
            <Link
              to="/contact?mode=consultation"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Request a Site-Specific 3D Shadow Study</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <SolarArray3D />

          <p className="mt-4 text-xs text-[#525B52]">
            Illustrative 3D orientation model representing an indicative 8 kW South-facing TOPCon rooftop array at ~20° N Indian latitude. Actual site shadow modelling is performed during physical engineering surveys.
          </p>
        </div>
      </section>

      {/* SECTION 7 — SOLAR SAVINGS CALCULATOR */}
      <section id="calculator" className="bg-white py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#C6A15B] mb-3">Interactive Planning Tool</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
              Solar Savings Calculator
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525B52]">
              Model indicative plant capacity, monthly generation, bill offset, and payback across Indian regions or international currencies.
            </p>
          </div>

          <SolarCalculator compact />
        </div>
      </section>

      {/* SECTION 8 — PROJECT PORTFOLIO */}
      <section className="bg-[#F8F7F2] py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C6A15B] mb-3">Project Portfolio · Sample Reference Concepts</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                Residential, Commercial & Industrial System Concepts
              </h2>
              <p className="mt-3 text-sm text-[#525B52]">
                The entries below are clearly labelled sample projects illustrating target engineering scopes until verified completed project case studies are added.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>View Full Sample Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.map((project) => (
              <Tilt3DCard key={project.id} maxTilt={4} className="h-full">
                <article className="h-full border border-[#202720]/10 bg-white flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F2] border-b border-[#202720]/8">
                    <SmartImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B52] mb-2">
                        <span className="font-medium text-[#14532D]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Sample Project</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-[family-name:var(--font-mono)] tabular-nums">{project.capacity}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#525B52] mt-1">{project.location}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#525B52]">{project.description}</p>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — GOVERNMENT SUBSIDY INFORMATION */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-[#C6A15B]">Indian Policy & Incentive Guidance</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                PM Surya Ghar & Residential Solar Subsidy Information
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#525B52]">
                Under the Government of India’s <strong className="font-semibold text-[#202720]">PM Surya Ghar: Muft Bijli Yojana</strong> (administered by MNRE), eligible residential households installing grid-connected rooftop solar with compliant Domestic Content Requirement (DCR) modules may apply for Central Financial Assistance via the National Portal.
              </p>
              <div className="aspect-[16/9] overflow-hidden border border-[#202720]/10 bg-[#F8F7F2]">
                <SmartImage
                  src={BRAND_IMAGES.subsidyPergola}
                  alt="Indian family home with elevated rooftop solar pergola array designed for grid-connected residential solar"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs leading-relaxed text-[#525B52] bg-[#F8F7F2] p-4 border border-[#202720]/10">
                <strong className="font-semibold text-[#202720]">Verification Notice:</strong> Subsidy eligibility, active slab amounts, vendor empanelment status, and Direct Benefit Transfer (DBT) timelines are governed exclusively by MNRE and local DISCOM authorities. All scheme terms must be verified on{' '}
                <a
                  href="https://pmsuryaghar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#14532D] underline underline-offset-2 inline-flex items-center gap-1"
                >
                  <span>pmsuryaghar.gov.in</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                . SUNVERA SOLAR provides documentation guidance and does not promise or guarantee subsidy approval.
              </p>

              <div className="pt-2">
                <Link
                  to="/services/government-subsidy"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors whitespace-nowrap"
                >
                  <span>Read Full Subsidy Eligibility Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F8F7F2] border border-[#202720]/12 p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] mb-5">
                Key Eligibility & Portal Steps (Residential)
              </h3>
              <ol className="space-y-4 text-sm text-[#525B52]">
                <li className="pb-4 border-b border-[#202720]/8">
                  <span className="font-semibold text-[#202720] block mb-1">1. Domestic Electricity Connection & Roof Ownership</span>
                  Applicant must hold a valid residential DISCOM consumer account and suitable roof space, without having previously claimed a rooftop solar subsidy for the same connection.
                </li>
                <li className="pb-4 border-b border-[#202720]/8">
                  <span className="font-semibold text-[#202720] block mb-1">2. Grid-Connected System with DCR Modules</span>
                  Subsidized residential installations require grid-tied net metering and approved domestically manufactured solar cells & modules (DCR).
                </li>
                <li className="pb-4 border-b border-[#202720]/8">
                  <span className="font-semibold text-[#202720] block mb-1">3. National Portal Feasibility & Registered Execution</span>
                  Registration, DISCOM technical feasibility, installation upload, and net-meter inspection proceed through the official National Portal workflow.
                </li>
                <li>
                  <span className="font-semibold text-[#202720] block mb-1">4. Direct Benefit Transfer (DBT)</span>
                  Upon DISCOM commissioning certification, verified subsidy claims are processed directly to the beneficiary bank account by the government portal.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — CUSTOMER TESTIMONIALS (CLEARLY LABELLED SAMPLES) */}
      <section className="bg-[#F8F7F2] py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#C6A15B] mb-3">Client Perspectives · Sample Placeholders</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
              Built for Long-Term Client Trust
            </h2>
            <p className="mt-3 text-sm text-[#525B52]">
              The testimonials below are clearly marked sample placeholders demonstrating our review layout. Replace with genuine verified client feedback once published.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="p-7 bg-white border border-[#202720]/10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#525B52]">
                    {item.segment} · Sample Placeholder
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-lg leading-relaxed text-[#202720]">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="pt-4 border-t border-[#202720]/10">
                  <p className="text-sm font-semibold text-[#202720]">{item.name}</p>
                  <p className="text-xs text-[#525B52] mt-0.5">{item.role}</p>
                  <p className="text-xs text-[#525B52]/80 mt-0.5">{item.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — BLOG AND KNOWLEDGE CENTRE */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C6A15B] mb-3">Blog & Knowledge Centre</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                Factual Solar Guides for Indian Homes & Businesses
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Browse All 10 Solar Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {recentArticles.map((article) => (
              <Tilt3DCard key={article.slug} maxTilt={4} className="h-full">
                <article className="h-full bg-white border border-[#202720]/10 flex flex-col">
                  <Link to={article.path} className="block aspect-[4/3] overflow-hidden bg-[#EFECE3] border-b border-[#202720]/8">
                    <SmartImage
                      src={article.image}
                      alt={article.imageAlt}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B52] mb-2.5">
                        <span className="text-[#14532D] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Updated {article.updatedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] leading-snug">
                        <Link to={article.path} className="hover:text-[#14532D] transition-colors">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525B52]">{article.excerpt}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#202720]/8">
                      <Link
                        to={article.path}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline underline-offset-4"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 — FAQ */}
      <section className="bg-[#F8F7F2] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-medium text-[#C6A15B]">Frequently Asked Questions</p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium tracking-tight text-[#202720]">
                Clear Answers Before You Invest
              </h2>
              <p className="text-sm leading-relaxed text-[#525B52]">
                Straightforward explanations covering installation costs, on-grid vs. off-grid systems, lifespans, maintenance, warranties, and Indian solar subsidies.
              </p>
              <div className="pt-2">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:underline underline-offset-4"
                >
                  <span>View All FAQs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CTA */}
      <FinalCtaSection />
    </div>
  );
}
