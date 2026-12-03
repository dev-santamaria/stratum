import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { PortfolioView } from "@/components/portfolio/portfolio-view";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio — Stratum Strategic Pillars & Practices",
  description:
    "Explore Stratum's four strategic pillars: Stratum Polls, Stratum Consulting, Stratum Digital marketplace, and Stratum A.I. analytical models.",
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-nairobi-skyline.jpg"
        breadcrumbs={[{ label: "Capabilities" }, { label: "Four Core Pillars" }]}
        eyebrow="Stratum Institutional Portfolio"
        title="Four Integrated Strategic Pillars"
        description="Stratum operates four interconnected divisions—Stratum Polls, Stratum Consulting, Stratum Digital, and Stratum A.I.—built to connect ground-level research with commercial execution."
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
              <span>View All 6 Services</span>
            </Link>
          </>
        }
      />

      {/* Dynamic Hash-Filtered Portfolio View */}
      <PortfolioView />

      {/* Advisory Mandate CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Cross-Pillar Mandates
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Need a Mixed-Method Study or Intermediation Mandate?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Our Nairobi desk combines polling, consulting advisory, digital commerce channels, and applied analytics into cohesive client programs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Contact Advisory Desk</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-sm font-medium text-white transition-colors"
            >
              <span>Tailored Research Solutions</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
