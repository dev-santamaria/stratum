import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { HeroCarousel } from "@/components/landing/hero-carousel";
import { HomePollWidget } from "@/components/polls/home-poll-widget";
import {
  ArrowRight,
  Compass,
  BarChart3,
  TrendingUp,
  Handshake,
  Globe2,
  Cpu,
  Vote,
  ShoppingBag,
  ShieldCheck,
  FileCheck2,
  MapPin,
  Briefcase,
} from "lucide-react";

export const metadata = {
  title: "Stratum Research Ltd — Market Intelligence, Polling & Commercial Intermediation",
  description:
    "Independent market intelligence, primary empirical fieldwork, public polling, and vetted B2B commercial intermediation across East Africa and emerging trade corridors.",
};

const STRATEGIC_PILLARS = [
  {
    number: "01",
    title: "Stratum Polls",
    kicker: "Public Opinion & Consumer Feedback",
    description:
      "First-hand consumer and public opinion polling across digital and field channels—analyzed, visualized, and archived for continuous longitudinal brand tracking.",
    capabilities: [
      "Digital & field-based opinion polling",
      "Demographic weighting & statistical reporting",
      "Embeddable public & syndicated pulse trackers",
    ],
    accentClass: "border-t-[#002B49]",
    icon: Vote,
    href: "/polls",
    cta: "Explore Stratum Polls",
  },
  {
    number: "02",
    title: "Stratum Consulting",
    kicker: "Advisory & B2B Intermediation",
    description:
      "Executive advisory on route-to-market design, distributor due diligence, and confidential bilateral Deal Rooms structured under mutual NDAs.",
    capabilities: [
      "Route-to-market & competitive strategy",
      "On-site distributor & warehouse vetting",
      "Bilateral Deal Room & escrow facilitation",
    ],
    accentClass: "border-t-[#167D3C]",
    icon: Handshake,
    href: "/portfolio#stratum-consulting",
    cta: "Explore Consulting",
  },
  {
    number: "03",
    title: "Stratum Digital",
    kicker: "Hybrid Marketplace & Research Store",
    description:
      "A unified commercial gateway where verified regional brands test and auction products while institutions license empirical research dossiers and datasets.",
    capabilities: [
      "Verified physical & commercial product listings",
      "Direct B2C & B2B wholesale product catalog",
      "Curated vendor onboarding & trade storefront",
    ],
    accentClass: "border-t-[#004B87]",
    icon: ShoppingBag,
    href: "/marketplace",
    cta: "Visit Marketplace",
  },
  {
    number: "04",
    title: "Stratum A.I.",
    kicker: "Applied Data Models & Enablement",
    description:
      "Applied machine learning and econometric modeling to refine primary field datasets, alongside corporate workplace AI productivity training for enterprise teams.",
    capabilities: [
      "Anomaly detection & field quality assurance",
      "Econometric & price-elasticity modeling",
      "Corporate workplace AI adoption workshops",
    ],
    accentClass: "border-t-[#0C1E33]",
    icon: Cpu,
    href: "/portfolio#stratum-ai",
    cta: "Explore Stratum A.I.",
  },
];

const METHODOLOGY_STAGES = [
  { step: "01", title: "Frame & Define", summary: "Scoping charter, hypotheses & confidentiality." },
  { step: "02", title: "Ethics & Sampling", summary: "Informed consent & stratified quotas." },
  { step: "03", title: "Ground Fieldwork", summary: "GPS-audited sweeps & vernacular IDIs." },
  { step: "04", title: "Analyse & Model", summary: "Econometrics, elasticity & peer review." },
  { step: "05", title: "Connect & Activate", summary: "Executive memo, Deal Room & market launch." },
];

const CORE_SERVICES = [
  {
    number: "01",
    title: "Market Research & Field Studies",
    description:
      "Primary quantitative and qualitative fieldwork across urban centers and traditional trade channels, governed by double-blind protocols.",
    icon: Compass,
    href: "/services#research",
  },
  {
    number: "02",
    title: "Business Intelligence & Tracking",
    description:
      "Structured monitoring of competitor positioning, informal retail shelf pricing, distribution margins, and regulatory shifts.",
    icon: BarChart3,
    href: "/services#intelligence",
  },
  {
    number: "03",
    title: "Opportunity & Feasibility Studies",
    description:
      "Pre-investment demand sizing, unit economics modeling, and willingness-to-pay validation prior to capital deployment.",
    icon: TrendingUp,
    href: "/services#opportunity",
  },
  {
    number: "04",
    title: "Business Intermediation & Partnerships",
    description:
      "Connecting international entrants and local enterprises with audited distributors, suppliers, and joint-venture counterparties.",
    icon: Handshake,
    href: "/services#intermediation",
  },
  {
    number: "05",
    title: "Market Access & Expansion Strategy",
    description:
      "Corridor entry roadmaps addressing trade tariffs, licensing requirements, and subnational distribution architecture.",
    icon: Globe2,
    href: "/services#market-access",
  },
  {
    number: "06",
    title: "Digital Market Intelligence",
    description:
      "Analyzing mobile money liquidity, e-commerce adoption, and conversational commerce behavior across African markets.",
    icon: Cpu,
    href: "/services#digital-market",
  },
];

const SIDE_DISPATCHES = [
  {
    category: "Research Brief",
    code: "STR-BRF-01",
    title: "Traditional Duka & Neighborhood Kiosk Distribution Dynamics",
    summary:
      "Concise overview examining how neighborhood shopkeepers manage daily restocking, pack-size velocity, and shelf availability across traditional retail.",
    href: "/research-briefs",
    cta: "View Research Brief",
  },
  {
    category: "Bilateral Trade Analysis",
    code: "STR-BLG-2026-00003",
    title: "Cross-Border Sourcing: Why Direct Supplier Vetting Matters for Regional Importers",
    summary:
      "How growing wholesalers reduce cargo specification risk through structured supplier verification, clear contracts, and milestone payments.",
    href: "/blogs/south-south-trade-china-africa-manufacturing",
    cta: "Read Full Essay",
  },
  {
    category: "Sensory & Consumer Research",
    code: "STR-BLG-2026-00005",
    title: "Local-Language Sensory Testing: Why Product Formulations Need Native Moderation",
    summary:
      "Exploring why standardized English questionnaires miss subtle palate, texture, and preparation rituals in local consumer markets.",
    href: "/blogs/sensory-testing-local-dialects-fmcg-formulation",
    cta: "Read Full Essay",
  },
];

const INDUSTRY_SECTORS = [
  { name: "Consumer Goods & Retail", href: "/industries#consumer-retail" },
  { name: "Financial Services & Fintech", href: "/industries#financial-services" },
  { name: "Healthcare & Pharmaceuticals", href: "/industries#healthcare" },
  { name: "Agriculture & Food Systems", href: "/industries#agriculture-food" },
  { name: "Energy & Clean Infrastructure", href: "/industries#energy" },
  { name: "Manufacturing & Industrial", href: "/industries#manufacturing" },
  { name: "Technology & Telecoms", href: "/industries#technology" },
  { name: "Mobility & Cross-Border Trade", href: "/industries#mobility-transport" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-16 sm:pb-0">
      <Navbar />

      {/* =====================================================================
          BAND 1: INNOVATIVE PHOTOGRAPHIC EDITORIAL HERO CAROUSEL
         ===================================================================== */}
      <HeroCarousel />

      {/* =====================================================================
          BAND 2: FEATURED RESEARCH & EDITORIAL ANALYSIS (Asymmetrical Grid)
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Featured Perspectives &amp; Methodologies
              </span>
              <h2 className="text-3xl sm:text-[34px] font-semibold text-foreground tracking-tight">
                Latest Research &amp; Analytical Dispatches
              </h2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline shrink-0"
            >
              <span>View All Editorial Analysis</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Lead Editorial Feature (7 Cols) */}
            <article className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-border bg-muted">
                  <Image
                    src="/images/landing-kiosk.jpg"
                    alt="Traditional neighborhood retail kiosk in East Africa"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#167D3C]">
                    Retail Telemetry &amp; FMCG
                  </span>
                  <span className="text-border">|</span>
                  <span className="text-muted-foreground">East Africa Retail Desk</span>
                  <span className="text-border">|</span>
                  <span className="font-mono text-muted-foreground">STR-BLG-2026-00001</span>
                </div>

                <h3 className="editorial-serif text-2xl sm:text-3xl font-semibold text-foreground leading-snug">
                  <Link href="/blogs/why-supermarket-audits-miss-african-retail" className="hover:text-[#004B87] transition-colors">
                    Why Supermarket Audits Miss Traditional African Retail: The Informal Duka Reality
                  </Link>
                </h3>

                <p className="text-base text-muted-foreground leading-relaxed">
                  Syndicated retail audits designed for OECD economies prioritize barcode scanners in modern hypermarkets. Across East African commercial corridors, everyday staple liquidity flows through cash-and-carry neighborhood dukas where working-capital turnover—and single-coin pack architecture—determines shelf survival.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/blogs/why-supermarket-audits-miss-african-retail"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:underline"
                >
                  <span>Read Full Editorial Essay</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>

            {/* Right Rail: 3 Structured Dispatches (5 Cols) */}
            <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10 flex flex-col justify-between divide-y divide-border">
              {SIDE_DISPATCHES.map((item) => (
                <article key={item.code} className="py-6 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-[0.12em] text-[#004B87]">
                      {item.category}
                    </span>
                    <span className="font-mono text-muted-foreground">{item.code}</span>
                  </div>

                  <h4 className="editorial-serif text-xl font-semibold text-foreground leading-snug">
                    <Link href={item.href} className="hover:text-[#004B87] transition-colors">
                      {item.title}
                    </Link>
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline pt-1"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 3: FOUR INTEGRATED INSTITUTIONAL PILLARS + 5-STAGE PROCESS STRIP
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Institutional Architecture
            </span>
            <h2 className="text-3xl sm:text-[34px] font-semibold text-foreground tracking-tight">
              Four Integrated Strategic Pillars
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Stratum bridges the gap between knowing what a market wants and executing commercially inside it—connecting primary polling, strategic advisory, digital trade, and applied AI under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STRATEGIC_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className={`bg-card border border-border border-t-[3px] ${pillar.accentClass} p-7 flex flex-col justify-between space-y-6 stratum-card-hover`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        PILLAR {pillar.number}
                      </span>
                      <Icon className="size-5 text-[#004B87]" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold text-foreground">{pillar.title}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#167D3C]">
                        {pillar.kicker}
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-border text-sm text-foreground">
                      {pillar.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span className="mt-2 size-1.5 bg-[#004B87] shrink-0" />
                          <span className="leading-snug">{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Concise 5-Stage Engagement Process Strip */}
          <div className="bg-card border border-border p-7 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                  End-to-End Mandate Lifecycle
                </span>
                <h3 className="text-lg font-semibold text-foreground mt-0.5">
                  How Stratum Moves From Research Question to Commercial Execution
                </h3>
              </div>
              <Link
                href="/how-we-work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline shrink-0"
              >
                <span>Full Methodology</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {METHODOLOGY_STAGES.map((stage) => (
                <div key={stage.step} className="space-y-1.5">
                  <div className="font-mono text-xs font-semibold text-[#004B87]">
                    STAGE {stage.step}
                  </div>
                  <div className="text-[15px] font-semibold text-foreground">{stage.title}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{stage.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 4: GOVERNANCE & INTERACTIVE STRATUM POLL SPOTLIGHT (Pure White)
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-background border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                  Research Governance &amp; Rigor
                </span>
                <h2 className="text-3xl sm:text-[34px] font-semibold text-foreground tracking-tight leading-tight">
                  Built on Empirical Standards, Not Recycled Desk Estimates.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Operating from our Nairobi headquarters, Stratum anchors every mandate in methodological transparency, verifiable field controls, and strict participant ethics rather than opaque secondary scraping.
                </p>
              </div>

              <div className="space-y-6 border-t border-border pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#F4F7FA] border border-border text-[#004B87] shrink-0">
                    <MapPin className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground">
                      GPS-Geofenced &amp; Vernacular Primary Fieldwork
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Field campaigns enforce polygon boundaries, anti-spoofing telemetry, and mother-tongue interviews so consumer and merchant feedback reflects real ground conditions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#F4F7FA] border border-border text-[#167D3C] shrink-0">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground">
                      Ethical Research, Informed Consent &amp; Data Privacy
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Field studies prioritize transparent informed consent, respondent anonymization, and disciplined data privacy controls across every phase of collection and reporting.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#F4F7FA] border border-border text-[#002B49] shrink-0">
                    <FileCheck2 className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground">
                      Auditable Mutual-NDA Deal Intermediation
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Every bilateral introduction and Deal Room operates under executed non-disclosure agreements, physical distributor verification, and structured milestone escrow options.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomePollWidget />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 5: SIX CORE ADVISORY SERVICES & INDUSTRY PRACTICES (Cool Paper)
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Advisory &amp; Research Practices
              </span>
              <h2 className="text-3xl sm:text-[34px] font-semibold text-foreground tracking-tight">
                Six Core Institutional Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline shrink-0"
            >
              <span>Explore Full Service Scope</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.number}
                  href={service.href}
                  className="bg-card border border-border p-7 space-y-4 stratum-card-hover group block"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#004B87]">
                      {service.number}
                    </span>
                    <Icon className="size-5 text-muted-foreground group-hover:text-[#004B87] transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-[#004B87] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#004B87]">
                    <span>Practice details</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="bg-card border border-border p-7 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-foreground">
                Focused Sector Practices Across Emerging Markets
              </h3>
              <Link
                href="/industries"
                className="text-sm font-semibold text-[#004B87] hover:underline inline-flex items-center gap-1"
              >
                <span>All 13 Industry Practices</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {INDUSTRY_SECTORS.map((sector) => (
                <Link
                  key={sector.name}
                  href={sector.href}
                  className="px-4 py-3 bg-[#F4F7FA] dark:bg-muted/40 border border-border hover:border-[#004B87] text-sm font-medium text-foreground hover:text-[#004B87] transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">{sector.name}</span>
                  <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 6: DUAL INSTITUTIONAL CTA — CLIENTS & TALENT/FELLOWSHIP
         ===================================================================== */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-border">
            <div className="p-8 sm:p-12 bg-[#002B49] text-white space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                For Enterprises, Investors &amp; Institutions
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-white">
                Commission a Tailored Research Study or Market Entry Mandate.
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Share your commercial objectives with our Nairobi advisory desk. We prepare structured methodology proposals, sample architectures, and bilateral NDA frameworks.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact?cta=COMMISSION_RESEARCH"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#002B49] hover:bg-slate-100 text-sm font-semibold transition-colors"
                >
                  <span>Submit Scoping Brief</span>
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/research-briefs"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-white/35 text-white hover:bg-white/10 text-sm font-medium transition-colors"
                >
                  <span>Inspect Sample Briefs</span>
                </Link>
              </div>
            </div>

            <div className="p-8 sm:p-12 bg-[#F4F7FA] dark:bg-card space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                <Briefcase className="size-4" />
                <span>Careers, Volunteering &amp; Field Fellowship</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-foreground">
                Join Stratum as an Analyst, Field Fellow, or Research Volunteer.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Work alongside economists and field coordinators, co-author working papers inside our Research Paper Studio, log verified fellowship hours, and build an empirical career.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#002B49] text-white hover:bg-[#004B87] text-sm font-semibold transition-colors"
                >
                  <span>Explore Open Roles &amp; Fellowships</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
