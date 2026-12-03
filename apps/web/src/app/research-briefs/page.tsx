import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { SampleResearchBriefs } from "@/components/research/sample-research-briefs";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Compass,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sample Research Briefs & Scoping Blueprints — Stratum Research Ltd",
  description:
    "Inspect Stratum's sample research briefs, scoping charters, and methodological sample architectures across FMCG retail distribution, healthcare supply verification, and commercial opportunity screening.",
};

export default function ResearchBriefsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        editorialSerif
        backgroundImage="/images/landing-market-produce.jpg"
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: "Research Briefs" },
        ]}
        eyebrow="Methodological Transparency"
        title="Sample Research Briefs & Scoping Blueprints"
        description="Stratum demonstrates analytical rigor through transparent research design, disciplined problem framing, and statistically grounded sample architectures. Inspect our reference blueprints below."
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
              href="/reports"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>View Sector Reports</span>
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

      {/* Governance Strip */}
      <section className="py-5 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container flex flex-wrap items-center gap-4 text-xs font-medium text-foreground">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-background border border-border">
            <CheckCircle2 className="size-3.5 text-[#004B87]" />
            <span>Double-Blind Enumeration</span>
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-background border border-border">
            <ShieldCheck className="size-3.5 text-[#167D3C]" />
            <span>95% Confidence Interval Target</span>
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-background border border-border">
            <Compass className="size-3.5 text-[#004B87]" />
            <span>Subnational GPS Geofencing</span>
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-background border border-border">
            <Lock className="size-3.5 text-[#002B49] dark:text-sky-300" />
            <span>Bilateral NDA Protection</span>
          </span>
        </div>
      </section>

      {/* Main Research Briefs Inspector */}
      <section className="py-14 sm:py-20 bg-background border-b border-border">
        <div className="institutional-container">
          <SampleResearchBriefs />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Custom Study Scoping
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to Commission a Statistically Grounded Field Study?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Whether entering a new East African retail corridor or verifying supplier credentials, our Nairobi desk drafts tailored sample designs and scoping charters for your mandate.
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
              href="/how-we-work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>How We Work</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
