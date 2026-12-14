import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Work — Research Samples & Deliverable Structure | Stratum Research Ltd",
  description:
    "See what a Stratum brief looks like. Read our public-source research sample on Nairobi institutional e-waste collection and inspect our decision-memo structures.",
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-nairobi-skyline.jpg"
        breadcrumbs={[{ label: "Our Work" }]}
        eyebrow="Our Work"
        title="See what a Stratum brief looks like."
        description="Every engagement is built around the decision in front of the client—showing the question, the approach and the deliverable. Examples below are public-source samples and illustrative structures, not confidential client engagements."
      />

      <main className="flex-1 py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container space-y-8">
          {/* 1. LIVE PUBLIC-SOURCE RESEARCH SAMPLE: Nairobi Institutional E-Waste */}
          <div className="bg-[#061E34] text-white border border-[#123A5D] p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.14em] text-emerald-300 border border-emerald-400/35 bg-emerald-500/10 px-3 py-1">
                  Research Sample &middot; Public-Source Study
                </span>

                <h2 className="editorial-serif text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
                  Can Nairobi’s offices and campuses support reliable e-waste collection?
                </h2>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  A preliminary market assessment of retired institutional IT equipment in Nairobi County—examining public statistics, policy direction, and the exact supply checks required before piloting.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/insights/nairobi-e-waste-collection-assessment"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Read full sample study</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="/insights/dangote-lamu-refinery-kenyan-businesses"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                  >
                    <span>Read Lamu refinery market note</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#E9F2EB] text-[#061E34] border-t-4 border-t-[#167D3C] p-7 sm:p-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C] block">
                  The Recommendation
                </span>
                <p className="text-2xl font-bold leading-snug">
                  Verify supply before piloting.
                </p>
                <dl className="divide-y divide-[#C6D7CB] border-t border-[#C6D7CB] text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-semibold text-[#265C4A]">Market</dt>
                    <dd className="text-right font-medium">Nairobi County</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-semibold text-[#265C4A]">Scope</dt>
                    <dd className="text-right font-medium">Retired IT from offices &amp; campuses</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-semibold text-[#265C4A]">Method</dt>
                    <dd className="text-right font-medium">Public-source desk research</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* 2. ILLUSTRATIVE DECISION-MEMO STRUCTURES */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Illustrative Structure A: Feasibility Brief */}
            <div className="border border-border border-t-[3px] border-t-[#061E34] bg-card p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.12em] text-[#167D3C] block">
                  Illustrative Structure / Not Client Work
                </span>
                <h3 className="text-2xl font-bold text-[#061E34] dark:text-white">
                  Kenya market-entry feasibility brief
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A manufacturer wants to know where to start and what it must verify before committing capital.
                </p>
                <div className="divide-y divide-border border-t border-border pt-2">
                  <div className="py-3">
                    <div className="text-sm font-bold text-foreground">Decision</div>
                    <div className="text-sm text-muted-foreground">Proceed, test further or pause</div>
                  </div>
                  <div className="py-3">
                    <div className="text-sm font-bold text-foreground">Evidence</div>
                    <div className="text-sm text-muted-foreground">Demand signals, pricing and channels</div>
                  </div>
                  <div className="py-3">
                    <div className="text-sm font-bold text-foreground">Risks</div>
                    <div className="text-sm text-muted-foreground">What still needs field validation</div>
                  </div>
                </div>
              </div>
              <Link
                href="/services/feasibility"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline"
              >
                <span>See feasibility service scope</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            {/* Illustrative Structure B: Partner Screening Matrix */}
            <div className="border border-border border-t-[3px] border-t-[#004B87] bg-card p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.12em] text-[#004B87] block">
                  Illustrative Structure / Partner Due Diligence
                </span>
                <h3 className="text-2xl font-bold text-[#061E34] dark:text-white">
                  Partner screening matrix
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Structured comparison of shortlisted local distributors, suppliers or implementation partners prior to commercial contracting.
                </p>
                <ul className="space-y-2.5 pt-2 border-t border-border text-sm text-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                    <span>Geographic coverage &amp; active channel fit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                    <span>Operating capacity, warehousing &amp; track record</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                    <span>Independent evidence to check &amp; follow-up questions</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/services/partner-due-diligence"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline"
                >
                  <span>View partner due diligence</span>
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/research-briefs"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  <FileText className="size-3.5" />
                  <span>More topic briefs</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Client Confidentiality Policy */}
          <div className="p-6 border border-border bg-[#F4F7FA] dark:bg-card flex items-start gap-3.5 text-sm text-muted-foreground">
            <ShieldCheck className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-foreground">Client work policy:</strong> Named or anonymised client case studies are published only with explicit client permission and a verified scope and outcome. We do not display unverified client logos or fabricated project metrics.
            </p>
          </div>
        </div>
      </main>

      {/* Bottom CTA Bar */}
      <section className="py-14 sm:py-16 bg-[#061E34] text-white border-b border-[#123A5D]">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Need a brief for your own market?
          </h2>
          <Link
            href="/contact?cta=COMMISSION_RESEARCH"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Commission a Study</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
