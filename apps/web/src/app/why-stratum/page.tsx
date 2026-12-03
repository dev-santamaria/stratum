import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Cpu,
  Database,
  Globe2,
  LineChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Why Choose Stratum — Market Intelligence & Strategic Advantage",
  description:
    "Discover why businesses, investors, and brands choose Stratum Research Ltd: client-centered methodology, modern digital infrastructure, applied AI models, and services beyond insights.",
};

interface WhyChooseItem {
  index: string;
  kicker: string;
  title: string;
  description: string;
  accent: string;
  iconBg: string;
  icon: React.ElementType;
  ctaLabel: string;
  ctaHref: string;
}

const WHY_CHOOSE_STRATUM: WhyChooseItem[] = [
  {
    index: "01",
    kicker: "Client-First Philosophy",
    title: "Client Centered Approach",
    description:
      "Every research engagement is built around our clients' values, vision, and strategic priorities. We tailor scoping mandates to specific commercial objectives, ensuring close collaboration, transparent milestones, and direct senior accountability from scoping through final delivery.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Users2,
    ctaLabel: "Discuss an Engagement",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH",
  },
  {
    index: "02",
    kicker: "Modern Research Technology",
    title: "Digital Infrastructure for Research and Analysis",
    description:
      "Stratum deploys modern digital infrastructure and structured data pipelines to collect, clean, and validate field telemetry across diverse markets. We transform raw empirical observations into clear interactive views and executive reports built for decision-makers.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Database,
    ctaLabel: "Explore Business Intelligence",
    ctaHref: "/services#intelligence",
  },
  {
    index: "03",
    kicker: "Applied Artificial Intelligence",
    title: "Strategic Implementation of A.I. Models",
    description:
      "We apply machine learning and natural language processing selectively to strengthen analytical depth—supporting open-ended sentiment coding, consumer cohort clustering, and econometric trend modeling grounded in verified primary data.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Cpu,
    ctaLabel: "Explore Stratum A.I.",
    ctaHref: "/portfolio#stratum-ai",
  },
  {
    index: "04",
    kicker: "Commercial Enablement",
    title: "Services Beyond Market Insights",
    description:
      "Beyond diagnostic studies, Stratum connects intelligence to execution. Through Stratum Digital and our business intermediation desk, we help clients reach target markets, evaluate channel partners, and expand cross-border commercial reach.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Globe2,
    ctaLabel: "Explore Stratum Digital",
    ctaHref: "/portfolio#stratum-digital",
  },
  {
    index: "05",
    kicker: "Competitive Positioning",
    title: "Stay Ahead by Understanding Competitor Strategies",
    description:
      "Through structured Conjoint and MaxDiff choice modeling alongside retail shelf and pricing audits, we help teams evaluate competitor positioning, price elasticity, and channel mechanics so strategic moves are backed by evidence.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: TrendingUp,
    ctaLabel: "Request Competitor Audit",
    ctaHref: "/services#research",
  },
];

const METHODOLOGIES = [
  {
    index: "01",
    icon: LineChart,
    title: "Conjoint & MaxDiff Modeling",
    description:
      "Deconstruct consumer feature trade-offs, price sensitivity thresholds, and attribute valuation to guide product and pricing strategy.",
  },
  {
    index: "02",
    icon: Cpu,
    title: "Sentiment & Cohort Clustering",
    description:
      "Combine structured surveys with natural language coding to segment subnational consumer cohorts across digital and traditional channels.",
  },
  {
    index: "03",
    icon: ShieldCheck,
    title: "Field-Verified Ground Truth",
    description:
      "Primary empirical observations collected directly from neighborhood kiosks, open-air wholesale markets, and commercial distribution corridors.",
  },
];

export default function WhyStratumPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-savannah-aerial.jpg"
        breadcrumbs={[{ label: "Institution" }, { label: "Why Stratum" }]}
        eyebrow="Our Institutional Advantage"
        title="Why Choose Stratum Research Ltd?"
        description="Stratum combines disciplined primary fieldwork, modern digital research infrastructure, applied analytical models, and commercial intermediation to help organisations operate with clarity across complex markets."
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
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Explore Our Portfolio</span>
            </Link>
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <span>5-Stage Methodology</span>
            </Link>
          </>
        }
      />

      {/* Five Operational Pillars */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Differentiating Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Five Pillars That Distinguish Our Work
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Built for boards, investors, and operating teams that need primary evidence tied directly to commercial execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_STRATUM.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`bg-card border border-border border-t-[3px] ${item.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${item.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {item.index}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#004B87] block">
                        {item.kicker}
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight text-foreground leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={item.ctaHref}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#002B49] dark:text-sky-300 transition-colors group"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* 6th Card: Direct Advisory Engagement */}
            <div className="bg-[#002B49] text-white border border-[#0E3F63] p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="size-10 bg-white/10 border border-white/20 flex items-center justify-center text-sky-200">
                    <Sparkles className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-sky-200">
                    06
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-sky-200 block">
                    Executive Mandate
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-white leading-snug">
                    Ready to Partner with Stratum?
                  </h3>
                </div>

                <p className="text-[15px] leading-relaxed text-slate-200">
                  Whether entering a new East African market, evaluating competitor pricing, or expanding through digital trade channels, our advisory desk structures double-blind research tailored to your exact objectives.
                </p>
              </div>

              <div className="pt-4 border-t border-white/15">
                <Link
                  href="/contact?cta=COMMISSION_RESEARCH"
                  className="inline-flex items-center justify-between w-full px-4 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
                >
                  <span>Commission a Study</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Research Methodologies */}
      <section className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
              Analytical Precision
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Research &amp; Analytical Methodologies
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              How our quantitative and qualitative practices convert complex market behavior into structured decision support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {METHODOLOGIES.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="p-7 border border-border bg-background space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="size-10 bg-[#002B49]/8 dark:bg-primary/15 text-[#002B49] dark:text-sky-300 flex items-center justify-center">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {m.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {m.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {m.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Start a Conversation
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to Gather Ground Truth &amp; Execute Growth?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Speak with our Nairobi advisory desk to scope a study, review sample methodology, or explore distributor intermediation.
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
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>Contact Advisory Desk</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
