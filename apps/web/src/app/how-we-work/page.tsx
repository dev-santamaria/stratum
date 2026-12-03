import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Clock,
  FileCheck,
  Globe2,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Database,
  Search,
  Building2,
  Layers,
  Users2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How We Work — 5-Stage Research & Commercialization Framework | Stratum",
  description:
    "Explore Stratum's systematic 5-stage research methodology, double-blind field verification, econometric modeling, and commercial partner matchmaking.",
};

interface StageItem {
  index: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  iconBg: string;
  icon: React.ElementType;
  ctaLabel: string;
  ctaHref: string;
}

const STAGES: StageItem[] = [
  {
    index: "01",
    name: "Frame & Define",
    tagline: "Strategic Scoping, Hypothesis Architecture & Governance",
    description:
      "Every engagement begins with an executive scoping session to translate business goals into testable research hypotheses. We calibrate statistical sample sizing (targeting 95% confidence intervals where quantitative sampling applies), define subnational geographic frames, and execute bilateral NDAs—delivering a signed Engagement Charter and Methodological Blueprint.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Search,
    ctaLabel: "Scope Stage 01",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&stage=01",
  },
  {
    index: "02",
    name: "Ground Fieldwork",
    tagline: "Double-Blind Enumerator Sweeps & Trade Audits",
    description:
      "Our field teams execute structured enumerator sweeps across informal retail dukas, wholesale corridors, and consumer households. Operating under double-blind protocols to eliminate brand observer bias, we combine regional-language intercepts with GPS-verified outlet observations to produce clean primary datasets.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Users2,
    ctaLabel: "Inquire on Fieldwork",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&stage=02",
  },
  {
    index: "03",
    name: "Analyse & Model",
    tagline: "Data Normalization, Elasticity & Quantitative Modeling",
    description:
      "Collected field datasets undergo statistical cleaning, outlier inspection, and informal-trade unit normalization. Our analysts model price sensitivity thresholds, cross-check distributor pricing against retail shelf observations, and synthesize channel margin structures.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Database,
    ctaLabel: "Discuss Analytics Scope",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&stage=03",
  },
  {
    index: "04",
    name: "Strategic Interpret",
    tagline: "Route-to-Market Blueprints & Executive Advisory",
    description:
      "Research leads translate quantitative and qualitative findings into practical boardroom recommendations—evaluating competitor whitespace, distribution bottlenecks, regulatory considerations, and capital allocation priorities in an Executive Intelligence Memo.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: TrendingUp,
    ctaLabel: "Request Advisory Brief",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&stage=04",
  },
  {
    index: "05",
    name: "Connect & Activate",
    tagline: "Partner Vetting, Site Visits & Commercial Structuring",
    description:
      "Where clients require execution support, Stratum bridges research into commercial action by facilitating vetted distributor introductions, physical warehousing assessments, and structured bilateral partnership frameworks under strict confidentiality.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Globe2,
    ctaLabel: "Inquire on Intermediation",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&stage=05",
  },
];

const AUDIT_TIERS = [
  {
    index: "01",
    icon: MapPin,
    label: "Spatial Check",
    title: "GPS Spatial Geofencing",
    description:
      "Location verification confirms that field interviews and outlet audits are logged strictly within approved sampling cluster boundaries. Out-of-zone records are flagged for review.",
  },
  {
    index: "02",
    icon: Users2,
    label: "Language & Consent",
    title: "Vernacular & Consent Audits",
    description:
      "Qualitative and household interviews enforce documented informed consent and authentic local-language moderation across English, Kiswahili, and regional dialects.",
  },
  {
    index: "03",
    icon: FileCheck,
    label: "Back-Check",
    title: "Supervisor Re-Contact Audits",
    description:
      "Independent field supervisors perform randomized back-checks by phone or site revisit to confirm respondent participation and validate recorded SKU pricing.",
  },
  {
    index: "04",
    icon: ShieldCheck,
    label: "Director Sign-Off",
    title: "Lead Methodological Review",
    description:
      "Every dataset and intelligence dossier undergoes formal methodological review by a senior research lead at our Nairobi HQ prior to client release.",
  },
];

const ENGAGEMENT_SCOPES = [
  {
    title: "Rapid Whitespace Brief",
    kicker: "Speed & Direction",
    badge: "2–3 Weeks",
    methodology:
      "Executive scoping, targeted consumer or trade pulse, competitor retail price check, and category whitespace scan.",
    deliverable:
      "Whitespace Summary, Competitor Pricing Matrix, and Decision Scoping Memo.",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&scope=rapid-whitespace",
  },
  {
    title: "Subnational Retail Audit",
    kicker: "Empirical Depth",
    badge: "3–6 Weeks",
    methodology:
      "GPS-verified retail kiosk and wholesale audit, local-language intercepts, stockout logging, and margin mapping.",
    deliverable:
      "Cleaned Primary Dataset, Trade Corridor Mapping, and Price Elasticity Model.",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&scope=subnational-census",
  },
  {
    title: "Longitudinal Brand Tracker",
    kicker: "Ongoing Telemetry",
    badge: "Quarterly Cycle",
    methodology:
      "Recurring consumer panel waves tracking aided/unaided recall, shelf availability, and net promoter shifts.",
    deliverable:
      "Recurring Executive Tracker Dossier and Longitudinal Trend Comparisons.",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&scope=brand-tracker",
  },
  {
    title: "Counterparty Due Diligence",
    kicker: "Transaction Readiness",
    badge: "2–4 Weeks",
    methodology:
      "Bilateral distributor or supplier screening, physical warehouse verification, reference checks, and partnership framing.",
    deliverable:
      "Counterparty Readiness Dossier and Structured Commercial Introduction Pack.",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&scope=cross-border-due-diligence",
  },
];

export default function HowWeWorkPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-market-produce.jpg"
        breadcrumbs={[{ label: "Institution" }, { label: "How We Work" }]}
        eyebrow="Research Methodology & Governance"
        title="From Questions to Intelligence. From Intelligence to Opportunity."
        description="Stratum operates a disciplined 5-stage research, modeling, and commercial intermediation framework built specifically for African and emerging trade markets where secondary desk data falls short."
        actions={
          <>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#five-stages"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <Layers className="size-4" />
              <span>The 5 Stages</span>
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <span>Our 6 Services</span>
            </Link>
          </>
        }
      />

      {/* Methodological Standards Bar */}
      <section className="py-8 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Scoping Intake</span>
                <Clock className="size-4 text-[#004B87]" />
              </div>
              <div className="text-lg font-semibold text-foreground">Prompt Desk Review</div>
              <p className="text-sm text-muted-foreground">Structured scoping memo &amp; methodology alignment</p>
            </div>

            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Statistical Rigor</span>
                <ShieldCheck className="size-4 text-[#167D3C]" />
              </div>
              <div className="text-lg font-semibold text-foreground tabular-nums">95% CI Target</div>
              <p className="text-sm text-muted-foreground">Sample power calibrated per study objective</p>
            </div>

            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Field Protocol</span>
                <Users2 className="size-4 text-[#004B87]" />
              </div>
              <div className="text-lg font-semibold text-foreground">Double-Blind</div>
              <p className="text-sm text-muted-foreground">Minimized sponsor &amp; observer response bias</p>
            </div>

            <div className="p-5 border border-border bg-background space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                <span>Governance</span>
                <Globe2 className="size-4 text-[#002B49] dark:text-sky-300" />
              </div>
              <div className="text-lg font-semibold text-foreground">Research Ethics</div>
              <p className="text-sm text-muted-foreground">Confidentiality &amp; informed respondent consent</p>
            </div>
          </div>
        </div>
      </section>

      {/* The 5 Sequential Stages */}
      <section id="five-stages" className="py-16 sm:py-24 border-b border-border bg-background scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              End-to-End Delivery
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Our 5-Stage Research &amp; Commercialization Process
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              From problem framing to on-the-ground fieldwork, quantitative modeling, executive interpretation, and partner activation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STAGES.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.name}
                  className={`bg-card border border-border border-t-[3px] ${s.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${s.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        Stage {s.index}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl font-semibold tracking-tight text-foreground">
                        {s.name}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#004B87]">
                        {s.tagline}
                      </p>
                    </div>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {s.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={s.ctaHref}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#002B49] dark:text-sky-300 transition-colors group"
                    >
                      <span>{s.ctaLabel}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* 6th Card: Central Nairobi Governance */}
            <div className="bg-[#002B49] text-white border border-[#0E3F63] p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="size-10 bg-white/10 border border-white/20 flex items-center justify-center text-sky-200">
                    <Building2 className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-sky-200">
                    Oversight
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Central Nairobi Oversight
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-sky-200">
                    Institutional Quality &amp; Confidentiality
                  </p>
                </div>

                <p className="text-[15px] text-slate-200 leading-relaxed">
                  All five stages are coordinated through our Westlands, Nairobi desk—ensuring direct senior oversight, ethical fieldwork standards, and strict client confidentiality from scoping to final delivery.
                </p>
              </div>

              <div className="pt-4 border-t border-white/15">
                <Link
                  href="/contact?cta=COMMISSION_RESEARCH"
                  className="inline-flex items-center justify-between w-full px-4 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
                >
                  <span>Speak With Nairobi Desk</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Tier Quality Verification */}
      <section className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
              Data Integrity Controls
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Four-Tier Verification &amp; Anti-Bias Protocol
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Every primary dataset captured across traditional wholesale markets, informal retail outlets, and consumer intercepts passes through four quality gates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIT_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.title}
                  className="p-6 border border-border bg-background space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <div className="size-9 bg-[#002B49]/8 dark:bg-primary/15 text-[#002B49] dark:text-sky-300 flex items-center justify-center">
                      <Icon className="size-4.5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {tier.index} &middot; {tier.label}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {tier.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Scopes */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Indicative Engagement Formats
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Typical Study Timelines &amp; Scopes
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Every project is scoped to your exact geographic footprint and decision urgency. Below are four representative engagement structures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGAGEMENT_SCOPES.map((scope) => (
              <div
                key={scope.title}
                className="border border-border bg-card p-6 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      {scope.kicker}
                    </span>
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-[#F4F7FA] dark:bg-muted text-[#004B87] dark:text-sky-300 border border-border">
                      {scope.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground leading-snug">
                    {scope.title}
                  </h3>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground block">
                      Approach
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {scope.methodology}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground block">
                      Deliverables
                    </span>
                    <p className="text-sm text-foreground font-medium leading-relaxed">
                      {scope.deliverable}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <Link
                    href={scope.ctaHref}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Request Scope</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Commission Research
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to Commission Ground Fieldwork or Strategic Advisory?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Share your target market, sector, and decision timeline with our Nairobi advisory desk. We will prepare a tailored research protocol and scoping estimate.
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
              <span>Explore Our 6 Services</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
