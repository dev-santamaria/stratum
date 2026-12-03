import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  ShieldCheck,
  Users2,
  Zap,
  Compass,
  Globe2,
  Phone,
  Target,
  Sparkles,
  TrendingUp,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Stratum Research Ltd | Market Intelligence & Intermediation",
  description:
    "Learn about Stratum Research Ltd: our mission, vision, core values, and pan-African market intelligence and business intermediation capabilities.",
};

const CORE_VALUES = [
  {
    index: "01",
    kicker: "Foundational Pillar",
    title: "Integrity",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: ShieldCheck,
    description:
      "At Stratum, we value impactful results and client satisfaction. This is why integrity is a core pillar of our operations. We believe that to deliver desirable results for our clients, both honesty and consistency have to be part of the service delivery process.",
  },
  {
    index: "02",
    kicker: "Bespoke Solutions",
    title: "Client Centered Approach",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Users2,
    description:
      "At Stratum, we believe in giving our clients value for their money. This is why we offer bespoke services, depending on a client's business needs, market gaps, and desired strategic objectives.",
  },
  {
    index: "03",
    kicker: "Evolving Intelligence",
    title: "Rapid Adaptation",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Zap,
    description:
      "As a data-dependent service provider, Stratum believes that consumer data points, market trends, digital infrastructure, and analysis models are rapidly evolving. We continuously refine our systems to ensure accuracy in understanding market trends and consumer behaviours.",
  },
];

const FRONTIER_THESIS = [
  {
    index: "01",
    title: "The Informal Trade Reality",
    icon: Compass,
    description:
      "A substantial share of everyday retail transactions across East and Sub-Saharan Africa flows through open-air markets and neighborhood dukas. We design primary fieldwork where authentic commerce transacts rather than relying solely on formal desk estimates.",
  },
  {
    index: "02",
    title: "Execution-Oriented Insights",
    icon: TrendingUp,
    description:
      "Beyond static slide decks, our mandate connects empirical findings to commercial action—helping organisations assess distribution capability, verify counterparty readiness, and structure practical market-entry roadmaps.",
  },
  {
    index: "03",
    title: "Cross-Continental Corridors",
    icon: Globe2,
    description:
      "From our Nairobi headquarters, we support trade, sourcing, and investment intermediation linking African growth markets with global supply and capital corridors under emerging AfCFTA frameworks.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-nairobi-skyline.jpg"
        breadcrumbs={[{ label: "Institution" }, { label: "About Stratum" }]}
        eyebrow="About Stratum Research Ltd"
        title="Market Intelligence, Strategic Research & Business Intermediation"
        description="Stratum Research Ltd is a Nairobi-headquartered market intelligence and business intermediation institution helping enterprises, investors, and founders understand complex markets, validate opportunities, and execute growth strategies."
        actions={
          <>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Explore Our 6 Services</span>
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <span>Four Core Pillars</span>
            </Link>
          </>
        }
        aside={
          <div className="bg-white/5 border border-white/15 p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-sky-200">
              <Building2 className="size-4 text-[#22C55E]" />
              <span>Institutional Profile</span>
            </div>
            <dl className="space-y-3 text-sm border-t border-white/15 pt-4">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Headquarters</dt>
                <dd className="text-white font-medium text-right">Westlands, Nairobi, Kenya</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Core Mandate</dt>
                <dd className="text-white font-medium text-right">Research &amp; Intermediation</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Standards</dt>
                <dd className="text-white font-medium text-right">Research Ethics &amp; Privacy</dd>
              </div>
            </dl>
          </div>
        }
      />

      {/* Mission & Vision Split Band */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Institutional Mandate
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Our Mission &amp; Our Vision
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              The guiding principles behind our empirical research, market telemetry, and cross-continental advisory practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-[#002B49] text-white border border-[#0E3F63] p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="size-10 bg-white/10 border border-white/20 flex items-center justify-center text-sky-200">
                    <Target className="size-5" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-sky-200">
                    How We Drive Impact
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Our Mission
                </h3>
                <p className="editorial-serif text-lg sm:text-[19px] leading-relaxed text-slate-100">
                  &ldquo;We are bridging investment gaps for high-impact entrepreneurs through real time insights, market intelligence and cross-continental investment intermediation.&rdquo;
                </p>
              </div>
            </div>

            <div className="bg-[#F4F7FA] dark:bg-card border border-border border-t-[3px] border-t-[#167D3C] p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="size-10 bg-[#167D3C] text-white flex items-center justify-center">
                    <Sparkles className="size-5" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#167D3C] font-semibold">
                    Centre of Excellence
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  Our Vision
                </h3>
                <p className="editorial-serif text-lg sm:text-[19px] leading-relaxed text-foreground/90">
                  &ldquo;Our vision is to be a global centre of excellence that empowers brands to build systems that solve high-value problems through data-driven insights and market trend analysis.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Operating Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Our Core Values
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              The standards defining our service delivery, client partnerships, and methodological rigor across every engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className={`bg-background border border-border border-t-[3px] ${val.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${val.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {val.index}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#004B87] block">
                        {val.kicker}
                      </span>
                      <h3 className="text-xl font-semibold text-foreground tracking-tight">
                        {val.title}
                      </h3>
                    </div>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Thesis */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
              Why We Exist
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Solving the Frontier Data Gap
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Standardized secondary reports frequently miss where authentic African retail and B2B commerce actually transacts. Stratum was built to bridge that visibility gap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FRONTIER_THESIS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 border border-border bg-card space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="size-10 bg-[#002B49]/8 dark:bg-primary/15 text-[#002B49] dark:text-sky-300 flex items-center justify-center">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional CTA Band */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                Nairobi Advisory Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Ready to Gather Ground Truth &amp; Execute Growth?
              </h2>
              <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
                Whether you need structured opinion polling, distributor due diligence, retail outlet audits, or applied AI models, our Nairobi desk is ready to support your mandate.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/contact?cta=COMMISSION_RESEARCH"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
              >
                <span>Commission a Study</span>
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="tel:+254721154382"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
              >
                <Phone className="size-4 text-[#22C55E]" />
                <span>+254 721 154382</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
