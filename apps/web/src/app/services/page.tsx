import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { ConsultationForm } from "@/components/landing/consultation-form";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Compass,
  Globe2,
  Handshake,
  Search,
  ShieldCheck,
  TrendingUp,
  Users2,
  FlaskConical,
  Building2,
  Sparkles,
  ChevronRight,
  BarChart3,
  Network,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our 6 Services — Primary Fieldwork, Intelligence & Intermediation | Stratum",
  description:
    "Explore Stratum's 6 core service lines: Research, Intelligence, Opportunity, Intermediation, Market Access, and Digital Market platform.",
};

interface ServiceItem {
  index: string;
  id: string;
  aliases?: string[];
  name: string;
  headline: string;
  description: string;
  accent: string;
  iconBg: string;
  icon: React.ElementType;
  ctaLabel: string;
  ctaHref: string;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    index: "01",
    id: "research",
    aliases: ["market-research"],
    name: "Research",
    headline: "Market research, consumer insights, brand tracking, product testing, and primary data collection.",
    description:
      "We execute primary fieldwork across neighborhood retail dukas, open-air wholesale corridors, and consumer households where secondary desk reports fall short. Operating under double-blind protocols to limit brand observer bias, our teams deliver GPS-verified outlet audits, consumer panels, and sensory product trials.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Compass,
    ctaLabel: "Commission Research",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&service=01_RESEARCH",
  },
  {
    index: "02",
    id: "intelligence",
    aliases: ["business-intelligence"],
    name: "Intelligence",
    headline: "Market analysis, competitor intelligence, opportunity assessment, and strategic insights.",
    description:
      "We transform raw market signals and empirical datasets into board-ready strategic intelligence. Our analysts evaluate competitor SKU positioning, retail pricing spreads, and wholesale distribution margins to deliver actionable Competitor Whitespace Matrices before major commercial commitments.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: TrendingUp,
    ctaLabel: "Request Intelligence",
    ctaHref: "/contact?cta=REQUEST_INTELLIGENCE&service=02_INTELLIGENCE",
  },
  {
    index: "03",
    id: "opportunity",
    aliases: ["opportunity-assessment"],
    name: "Opportunity",
    headline: "Investment screening, sector mapping, and commercial opportunity identification.",
    description:
      "We identify and screen high-conviction commercial opportunities for institutional investors, corporate acquirers, and expanding enterprises. By mapping structural supply-demand gaps and auditing value-chain margins across secondary urban hubs, we produce structured Sector Opportunity Maps and Screening Memos.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Search,
    ctaLabel: "Explore Opportunities",
    ctaHref: "/contact?cta=EXPLORE_INVESTMENT&service=03_OPPORTUNITY",
  },
  {
    index: "04",
    id: "intermediation",
    aliases: ["b2b-intermediation"],
    name: "Intermediation",
    headline: "Connecting businesses, investors, suppliers, distributors, and strategic partners.",
    description:
      "Stratum acts as an institutional business intermediary—connecting vetted buyers with audited regional distributors, manufacturers, and capital partners. We structure bilateral NDAs, support counterpart readiness reviews, and govern confidential deal rooms to enable durable commercial partnerships.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Handshake,
    ctaLabel: "Become Strategic Partner",
    ctaHref: "/contact?cta=STRATEGIC_PARTNER&service=04_INTERMEDIATION",
  },
  {
    index: "05",
    id: "market-access",
    aliases: ["market-entry"],
    name: "Market Access",
    headline: "Market-entry support, local partner identification, and regional expansion strategy.",
    description:
      "We design practical market-entry roadmaps for enterprises expanding across East African jurisdictions. Our advisory desk helps de-risk expansion by screening local operating partners and co-packers, mapping regulatory considerations, and structuring hybrid route-to-market distribution.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Globe2,
    ctaLabel: "Discuss Market Entry",
    ctaHref: "/contact?cta=DISCUSS_MARKET_ENTRY&service=05_MARKET_ACCESS",
  },
  {
    index: "06",
    id: "digital-market",
    aliases: ["digital-platform"],
    name: "Digital Market",
    headline: "Dedicated digital marketplace, syndicated research store, and commercial trade gateway.",
    description:
      "Through Stratum Digital, we bridge empirical intelligence with commercial distribution—providing curated research publications, institutional datasets, and vetted B2B trade storefronts where regional brands and buyers connect directly.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Network,
    ctaLabel: "Visit Marketplace",
    ctaHref: "/marketplace",
  },
];

const INTELLIGENCE_PILLARS = [
  {
    index: "01",
    title: "Tailored Market Research",
    description:
      "Bespoke empirical studies engineered for enterprises entering, scaling, or investing across African markets—analyzing addressable sizing, purchasing behavior, and channel margins.",
    icon: BarChart3,
    ctaHref: "/contact?cta=COMMISSION_RESEARCH",
    ctaLabel: "Commission Study",
  },
  {
    index: "02",
    title: "Brand Tracking & Polls",
    description:
      "Structured brand health tracking combining representative digital polling with field waves to measure recall, consideration funnels, and customer sentiment over time.",
    icon: Sparkles,
    ctaHref: "/polls",
    ctaLabel: "Explore Stratum Polls",
  },
  {
    index: "03",
    title: "Qualitative Research",
    description:
      "In-depth interviews (IDIs), focus group discussions, open-air market intercepts, and in-home ethnographic studies in English, Kiswahili, and regional languages.",
    icon: Users2,
    ctaHref: "/contact?cta=COMMISSION_RESEARCH",
    ctaLabel: "Schedule Qualitative Study",
  },
  {
    index: "04",
    title: "Product & Sensory Testing",
    description:
      "Empirical validation of formulations, packaging ergonomics, sachet durability, and price-value perception before committing manufacturing or distribution capital.",
    icon: FlaskConical,
    ctaHref: "/contact?cta=COMMISSION_RESEARCH",
    ctaLabel: "Initiate Concept Test",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-skyline.jpg"
        breadcrumbs={[{ label: "Capabilities" }, { label: "Our 6 Services" }]}
        eyebrow="Core Service Architecture"
        title="Six Distinct Capabilities Built for Complex & Emerging Markets"
        description="Stratum delivers Research, Intelligence, Opportunity, Intermediation, Market Access, and Digital Market capabilities—each governed by clear methodology and oriented toward commercial decisions."
        actions={
          <div className="flex flex-wrap gap-2">
            {SERVICES_CATALOG.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
              >
                <span className="font-mono text-sky-200">{s.index}</span>
                <span>{s.name}</span>
                <ChevronRight className="size-3.5 opacity-70" />
              </a>
            ))}
          </div>
        }
      />

      {/* Six Core Service Lines */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Practice Lines
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              The Stratum Services Portfolio
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Six integrated capabilities engineered for businesses, brands, institutional investors, and growth-stage founders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_CATALOG.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.id}
                  id={s.id}
                  className={`bg-card border border-border border-t-[3px] ${s.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors scroll-mt-28 relative`}
                >
                  {s.aliases?.map((alias) => (
                    <span key={alias} id={alias} className="absolute -top-28 left-0 pointer-events-none" />
                  ))}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${s.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        Service {s.index}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl font-semibold tracking-tight text-foreground">
                        {s.name}
                      </h3>
                      <p className="text-sm font-medium text-[#004B87] dark:text-sky-300 leading-snug">
                        {s.headline}
                      </p>
                    </div>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {s.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={s.ctaHref}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors"
                    >
                      <span>{s.ctaLabel}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Methodology Pillars */}
      <section className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
              Methodology Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Turning Market Signals into Actionable Intelligence
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Core empirical approaches deployed across client engagements depending on decision context and timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INTELLIGENCE_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="border border-border bg-background p-6 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div className="size-9 bg-[#002B49]/8 dark:bg-primary/15 text-[#002B49] dark:text-sky-300 flex items-center justify-center">
                        <Icon className="size-4.5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {p.index}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-foreground leading-snug">
                      {p.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={p.ctaHref}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#002B49] dark:text-sky-300 transition-colors"
                    >
                      <span>{p.ctaLabel}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Intake Workspace */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                  Commission a Mandate
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight leading-tight">
                  Ready to Initiate a Study or Advisory Brief?
                </h2>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  Every submission is reviewed directly by our Nairobi research desk. Outline your service line, target geography, and decision goals below.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-5 border border-border bg-card space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <ShieldCheck className="size-4 text-[#167D3C]" />
                    <span>Strict Client Confidentiality</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Every project brief is kept strictly confidential, with formal confidentiality agreements available upon request.
                  </p>
                </div>

                <div className="p-5 border border-border bg-card space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Building2 className="size-4 text-[#004B87]" />
                    <span>Direct Practice Assignment</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Inquiries route directly to the designated practice lead across our six capabilities.
                  </p>
                </div>

                <div className="p-5 border border-border bg-card space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Clock className="size-4 text-[#002B49] dark:text-sky-300" />
                    <span>Structured Scoping Proposal</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Receive a clear methodology design, indicative timeline, and commercial scoping memo promptly.
                  </p>
                </div>
              </div>

              <div className="p-5 border border-border bg-[#F4F7FA] dark:bg-card/40 text-sm space-y-1.5">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  Nairobi Advisory Operations
                </div>
                <div className="font-medium text-foreground">
                  Monday – Friday &middot; 08:00 – 18:00 EAT
                </div>
                <a href="mailto:info@stratumresearchltd.com" className="font-mono text-xs font-semibold text-[#004B87] hover:underline block pt-1">
                  info@stratumresearchltd.com
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Methodology &amp; Execution
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Want to See How We Execute From Scoping to Activation?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Review our 5-stage operational framework or speak directly with our advisory desk in Nairobi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Explore 5-Stage Process</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>Sector Coverage</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
