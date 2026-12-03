import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { ResearchStudioWrapper } from "@/components/research/research-studio-wrapper";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  FileText,
  TrendingUp,
  Sparkles,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Compass,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Insights & Market Telemetry — Stratum Research Ltd",
  description:
    "Explore research reports, subnational market telemetry, sample research briefs, and editorial perspectives from Stratum Research Ltd.",
};

interface InsightCategory {
  index: string;
  id: string;
  title: string;
  description: string;
  accent: string;
  iconBg: string;
  icon: React.ElementType;
  ctaHref: string;
  ctaLabel: string;
}

const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    index: "01",
    id: "reports",
    title: "Primary Research Reports",
    description:
      "Structured sector studies, retail distribution audits, and category frameworks across East African trade corridors—evaluating price thresholds, shelf availability, and informal-trade velocity through primary fieldwork.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: FileText,
    ctaHref: "/reports",
    ctaLabel: "Explore Research Reports",
  },
  {
    index: "02",
    id: "market-insights",
    title: "Subnational Market Telemetry",
    description:
      "Field-anchored telemetry tracking merchant replenishment behavior, informal distributor markups, and consumer spending adjustments across urban and peri-urban trading hubs.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: TrendingUp,
    ctaHref: "/reports#telemetry-studio",
    ctaLabel: "Open Telemetry Studio",
  },
  {
    index: "03",
    id: "consumer-pulse",
    title: "Consumer Pulse & Polling",
    description:
      "Direct consumer intercepts, digital pulses, and double-blind sensory concept tests capturing household cash allocation, brand switching triggers, and pack-size elasticity.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Sparkles,
    ctaHref: "/polls",
    ctaLabel: "Visit Stratum Polls",
  },
  {
    index: "04",
    id: "perspectives",
    title: "Editorial Dispatches & Essays",
    description:
      "Long-form essays and methodological perspectives from our Nairobi research desk covering traditional retail mechanics, ethical fieldwork governance, and cross-border trade structuring.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: BookOpen,
    ctaHref: "/blogs",
    ctaLabel: "Read Editorial Essays",
  },
];

export default function InsightsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        editorialSerif
        backgroundImage="/images/landing-kiosk.jpg"
        breadcrumbs={[{ label: "Insights & Research" }]}
        eyebrow="Stratum Research Library"
        title="Market Insights, Empirical Telemetry & Research Briefs"
        description="Explore research reports, sample study blueprints, public pulses, and editorial essays from the Stratum Nairobi desk—built on transparent research design and disciplined primary methodology."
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
              href="/research-briefs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <FileText className="size-4" />
              <span>Research Briefs</span>
            </Link>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <span>Research Reports</span>
            </Link>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <BookOpen className="size-4" />
              <span>Editorial Blogs</span>
            </Link>
          </>
        }
      />

      {/* Methodological Standards Strip */}
      <section className="py-8 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Methodology</span>
                <CheckCircle2 className="size-4 text-[#004B87]" />
              </div>
              <div className="text-lg font-semibold text-foreground">Primary-First</div>
              <p className="text-sm text-muted-foreground">Field-anchored evidence over desk extrapolation</p>
            </div>

            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Statistical Rigor</span>
                <ShieldCheck className="size-4 text-[#167D3C]" />
              </div>
              <div className="text-lg font-semibold text-foreground tabular-nums">95% CI Standard</div>
              <p className="text-sm text-muted-foreground">Power-calibrated sample design per study</p>
            </div>

            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Spatial Audits</span>
                <Compass className="size-4 text-[#004B87]" />
              </div>
              <div className="text-lg font-semibold text-foreground">GPS Verified</div>
              <p className="text-sm text-muted-foreground">Geofenced subnational outlet verification</p>
            </div>

            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Governance</span>
                <Building2 className="size-4 text-[#002B49] dark:text-sky-300" />
              </div>
              <div className="text-lg font-semibold text-foreground">Nairobi HQ</div>
              <p className="text-sm text-muted-foreground">Structured internal quality &amp; privacy review</p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Insight Categories */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Publication Channels
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Research Categories &amp; Telemetry Streams
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Navigate our public essays, structured research dossiers, polling pulses, and interactive data previews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSIGHT_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.id}
                  className={`bg-card border border-border border-t-[3px] ${cat.accent} p-7 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${cat.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {cat.index}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={cat.ctaHref}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#002B49] dark:text-sky-300 transition-colors"
                    >
                      <span>{cat.ctaLabel}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Telemetry Studio */}
      <section id="published-surveys" className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40 scroll-mt-24">
        <div className="institutional-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                Interactive Research Studio
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Empirical Survey &amp; Telemetry Explorer
              </h2>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Preview how Stratum structures cross-sectional distributions, trade corridor comparisons, and methodology outputs for client engagements.
              </p>
            </div>
            <div className="text-xs font-mono text-muted-foreground bg-background px-3.5 py-2 border border-border shrink-0">
              Protocol: Double-Blind &middot; 95% CI Target
            </div>
          </div>

          <div className="border border-border bg-background p-5 sm:p-8">
            <ResearchStudioWrapper />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Bespoke Research Desk
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Commission a Custom Market Study or Scoping Memo
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Need proprietary primary data or subnational telemetry for your category? Speak with our Nairobi research desk under a mutual NDA.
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
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>Explore All Services</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
