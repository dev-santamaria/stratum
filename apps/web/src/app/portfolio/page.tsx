import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Work — Sample Research Briefs & Deliverable Structure | Stratum Research Ltd",
  description:
    "See what a Stratum brief looks like. Illustrative sample decision memos and partner screening matrices showing the question, approach and deliverable.",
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
        description="Every engagement is built around the decision in front of the client—showing the question, the approach and the deliverable. Examples below are illustrative, not client engagements."
      />

      {/* Main Illustrative Sample Work Band (Exact PDF Page 4 Structure) */}
      <main className="flex-1 py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container space-y-8">
          {/* Primary Illustrative Sample Feature Card */}
          <div className="bg-[#061E34] text-white border border-[#123A5D] p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Narrative (6 cols) */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.14em] text-emerald-300 border border-emerald-400/35 bg-emerald-500/10 px-3 py-1">
                  Illustrative Sample / Not Client Work
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
                  Kenya market-entry feasibility brief
                </h2>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  A manufacturer wants to know where to start and what it must verify before committing capital.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact?cta=DISCUSS_MARKET_ENTRY&service=05_MARKET_ACCESS"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Discuss a similar brief</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="/services/feasibility"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                  >
                    <span>See feasibility scope</span>
                  </Link>
                </div>
              </div>

              {/* Right Inset Deliverable Structure Card (6 cols) */}
              <div className="lg:col-span-6 bg-background text-foreground border border-border p-7 sm:p-8 space-y-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C] block">
                  Proposed Deliverable Structure
                </span>

                <div className="divide-y divide-border">
                  <div className="py-4 first:pt-0 space-y-1">
                    <h3 className="text-base font-bold text-[#061E34] dark:text-white">
                      Decision
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Proceed, test further or pause — backed by a clear summary of trade-offs.
                    </p>
                  </div>

                  <div className="py-4 space-y-1">
                    <h3 className="text-base font-bold text-[#061E34] dark:text-white">
                      Evidence
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Demand signals, pricing and channels — combining public sources and local ground checks.
                    </p>
                  </div>

                  <div className="py-4 last:pb-0 space-y-1">
                    <h3 className="text-base font-bold text-[#061E34] dark:text-white">
                      Risks
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      What still needs field validation, regulatory confirmation or partner verification.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Second Illustrative Sample Card */}
          <div className="border border-border border-l-4 border-l-[#004B87] bg-[#F4F7FA] dark:bg-card p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="font-mono font-bold uppercase tracking-[0.12em] text-[#004B87]">
                  Illustrative Sample / Partner Due Diligence
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#061E34] dark:text-white">
                Partner screening matrix
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Structured comparison of shortlisted local distributors, suppliers or implementation partners across market coverage, operating capacity, independent evidence to check and follow-up questions before contracting.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#167D3C]" />
                  Geographic coverage &amp; channel fit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#167D3C]" />
                  Operating capacity &amp; track record
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#167D3C]" />
                  Evidence to verify before signing
                </span>
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <Link
                href="/services/partner-due-diligence"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#061E34] hover:bg-[#0D3254] text-white text-sm font-semibold transition-colors"
              >
                <span>View partner due diligence</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/research-briefs"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] border border-border bg-background hover:border-[#004B87] text-sm font-semibold text-foreground transition-colors"
              >
                <FileText className="size-4 text-[#004B87]" />
                <span>More topic briefs</span>
              </Link>
            </div>
          </div>

          {/* Honesty & Client Confidentiality Note */}
          <div className="p-6 border border-border bg-card flex items-start gap-3.5 text-sm text-muted-foreground">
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
