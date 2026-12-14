import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileText,
  Handshake,
  TrendingUp,
} from "lucide-react";

export const metadata = {
  title: "Stratum Research Ltd — Market Intelligence, Strategic Research & Intermediation",
  description:
    "Kenya-based market intelligence, strategic research and business intermediation helping businesses, investors and institutions understand African markets and act on reliable local evidence.",
};

const LEAD_SERVICES = [
  {
    kicker: "Understand",
    title: "Market research",
    description: "Find out what buyers need and how the market works.",
    href: "/services/market-research",
    cta: "View research scope",
    icon: Compass,
  },
  {
    kicker: "Validate",
    title: "Feasibility studies",
    description: "Test demand, costs and routes to market before investing.",
    href: "/services/feasibility",
    cta: "View feasibility scope",
    icon: TrendingUp,
  },
  {
    kicker: "Connect",
    title: "Partner due diligence",
    description: "Screen local counterparts and identify what to verify.",
    href: "/services/partner-due-diligence",
    cta: "View partner scope",
    icon: Handshake,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      {/* =====================================================================
          1. SINGLE FOCUSED OPENING HERO (Strong Nairobi Image, Zero Jargon)
         ===================================================================== */}
      <section className="relative bg-[#061E34] text-white border-b-2 border-[#167D3C]/60 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/landing-nairobi-skyline.jpg"
            alt="Nairobi skyline — Stratum Research Ltd"
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061E34] via-[#061E34]/94 to-[#061E34]/75" />
        </div>

        <div className="relative z-10 institutional-container py-16 sm:py-22 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Primary Pitch (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-white">
                Know which African markets to enter, and how to enter them.
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                Local field research, feasibility studies and partner due diligence for businesses, investors and institutions.
              </p>

              <p className="text-sm font-medium tracking-wide text-sky-200/90">
                See the Opportunity. Understand the Market. Make the Connection.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?cta=COMMISSION_RESEARCH"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-base transition-colors shadow-sm"
                >
                  <span>Commission a Study</span>
                  <ArrowRight className="size-4.5" />
                </Link>
                <Link
                  href="/insights/nairobi-e-waste-collection-assessment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold text-base transition-colors"
                >
                  <span>See a sample brief</span>
                </Link>
              </div>
            </div>

            {/* Right Framed Editorial Photography Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="border border-white/20 bg-[#0B2944]/90 overflow-hidden shadow-xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/landing-kiosk.jpg"
                    alt="Local African retail and field commerce"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061E34]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">Stratum Research Ltd</span>
                    <span className="font-mono text-emerald-300">Nairobi, Kenya</span>
                  </div>
                </div>
                <div className="p-5 sm:p-6 space-y-3 border-t border-white/15">
                  <div className="text-xs font-bold uppercase tracking-[0.12em] text-sky-200">
                    How Stratum Helps You Decide
                  </div>
                  <ul className="space-y-2 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>Primary field evidence rather than broad regional averages</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>Clear decision memos showing demand, risks, and next steps</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>Independent partner screening before capital is committed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SEE WHAT YOU RECEIVE (Live Public-Source Sample & Market Note)
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-background border border-border border-l-4 border-l-[#167D3C] p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-2xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                <FileText className="size-4" />
                <span>Research Sample &middot; Public-Source Study</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#061E34] dark:text-white tracking-tight">
                Can Nairobi’s offices and campuses support reliable e-waste collection?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                A preliminary market assessment of retired institutional IT equipment in Nairobi County—showing how Stratum weighs evidence, risks, and next steps.
              </p>
            </div>

            <div>
              <Link
                href="/insights/nairobi-e-waste-collection-assessment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] border-2 border-[#061E34] dark:border-sky-300 text-[#061E34] dark:text-white hover:bg-[#061E34] hover:text-white font-semibold text-sm transition-colors"
              >
                <span>Read sample study</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="bg-background border border-border border-l-4 border-l-[#004B87] p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-2xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#004B87]">
                <FileText className="size-4" />
                <span>Market Intelligence &middot; 7 December 2026</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#061E34] dark:text-white tracking-tight">
                What Dangote’s Lamu refinery could mean for Kenyan businesses
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Three opportunities Kenyan businesses can assess around the Lamu refinery, and the evidence to look for before committing capital.
              </p>
            </div>

            <div>
              <Link
                href="/insights/dangote-lamu-refinery-kenyan-businesses"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] border-2 border-[#004B87] dark:border-sky-300 text-[#004B87] dark:text-white hover:bg-[#004B87] hover:text-white font-semibold text-sm transition-colors"
              >
                <span>Read market note</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT YOU CAN HIRE US FOR (3 Lead Decision Cards)
         ===================================================================== */}
      <section className="py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                What You Can Hire Us For
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#061E34] dark:text-white tracking-tight">
                Start with the decision in front of you
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline shrink-0"
            >
              <span>Explore all services</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEAD_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="border border-border border-t-[3px] border-t-[#061E34] bg-card p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                        {item.kicker}
                      </span>
                      <div className="size-9 bg-[#E5EDF5] dark:bg-muted text-[#061E34] dark:text-sky-300 flex items-center justify-center">
                        <Icon className="size-4.5" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87]">
                    <span>{item.cta}</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. POSITIONING & IDENTITY STRIP (Exact Approved Positioning)
         ===================================================================== */}
      <section className="py-16 sm:py-22 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#004B87]">
                Stratum Research Ltd
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#061E34] dark:text-white tracking-tight leading-snug">
                Bridging Investment Gaps Through Intelligence, Insight &amp; Intermediation
              </h2>
              <p className="text-base sm:text-[17px] text-foreground/90 leading-relaxed">
                Stratum Research Ltd helps businesses, investors, brands and strategic partners understand markets, identify opportunities and navigate complex markets through research, intelligence and business connections.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                From market understanding to opportunity identification and strategic partnerships, we help turn informed decisions into actionable business possibilities.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/services"
                className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-[2px] bg-[#061E34] hover:bg-[#0D3254] text-white font-semibold text-sm transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact?cta=EXPLORE_INVESTMENT"
                className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-[2px] border border-[#061E34] dark:border-border bg-background hover:bg-[#E5EDF5] dark:hover:bg-muted text-[#061E34] dark:text-white font-semibold text-sm transition-colors"
              >
                <span>Discuss an Opportunity</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/how-we-work"
                className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-[2px] border border-border bg-background hover:border-[#004B87] text-foreground font-medium text-sm transition-colors"
              >
                <span>See How We Work</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FINAL DECISION CTA BAR
         ===================================================================== */}
      <section className="py-14 sm:py-16 bg-[#061E34] text-white border-b border-[#123A5D]">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ground the next decision in local evidence.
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
