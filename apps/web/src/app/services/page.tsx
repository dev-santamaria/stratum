import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Compass,
  TrendingUp,
  Handshake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services — Research for Real Business Decisions | Stratum Research Ltd",
  description:
    "Start with the decision in front of you. Market research & fieldwork, market entry & feasibility, partner due diligence, and our six distinct service lines.",
};

const LEAD_SERVICES = [
  {
    kicker: "Understand the market",
    title: "Market research & fieldwork",
    description:
      "Get customer, competitor, pricing and channel evidence. Receive a market brief and supporting data.",
    href: "/services/market-research",
    cta: "View research approach",
    icon: Compass,
  },
  {
    kicker: "Test the opportunity",
    title: "Market entry & feasibility",
    description:
      "Assess demand, route to market and investment risks. Receive a decision memo with next steps.",
    href: "/services/feasibility",
    cta: "See feasibility detail",
    icon: TrendingUp,
  },
  {
    kicker: "Find the right partner",
    title: "Partner due diligence",
    description:
      "Map, screen and compare potential distributors, suppliers or implementation partners.",
    href: "/services/partner-due-diligence",
    cta: "Discuss a partner brief",
    icon: Handshake,
  },
];

export const SERVICES_CATALOG = [
  {
    number: "01",
    id: "research",
    aliases: ["market-research"],
    name: "Research",
    description:
      "Market research, consumer insights, brand tracking, product testing and data collection.",
    ctaLabel: "Commission a Research Study",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&service=01_RESEARCH",
  },
  {
    number: "02",
    id: "intelligence",
    aliases: ["business-intelligence"],
    name: "Intelligence",
    description:
      "Market analysis, competitor intelligence, opportunity assessment and strategic insights.",
    ctaLabel: "Request Market Intelligence",
    ctaHref: "/contact?cta=REQUEST_INTELLIGENCE&service=02_INTELLIGENCE",
  },
  {
    number: "03",
    id: "opportunity",
    aliases: ["opportunity-assessment"],
    name: "Opportunity",
    description:
      "Investment screening, sector mapping and commercial opportunity identification.",
    ctaLabel: "Explore Investment Opportunities",
    ctaHref: "/contact?cta=EXPLORE_INVESTMENT&service=03_OPPORTUNITY",
  },
  {
    number: "04",
    id: "intermediation",
    aliases: ["b2b-intermediation"],
    name: "Intermediation",
    description:
      "Connecting businesses, investors, suppliers, distributors and strategic partners.",
    ctaLabel: "Become a Strategic Partner",
    ctaHref: "/contact?cta=STRATEGIC_PARTNER&service=04_INTERMEDIATION",
  },
  {
    number: "05",
    id: "market-access",
    aliases: ["market-entry"],
    name: "Market Access",
    description:
      "Market-entry support, local partner identification and expansion strategy.",
    ctaLabel: "Discuss Market Entry",
    ctaHref: "/contact?cta=DISCUSS_MARKET_ENTRY&service=05_MARKET_ACCESS",
  },
  {
    number: "06",
    id: "digital-market",
    aliases: ["digital-platform"],
    name: "Digital Market",
    description:
      "A separate digital platform or marketplace offering, with its own clearly defined features.",
    ctaLabel: "Visit Stratum Marketplace",
    ctaHref: "/marketplace",
  },
];

const ADDITIONAL_CAPABILITIES = [
  {
    title: "Market tracking",
    description: "Track prices, competitors and channels.",
  },
  {
    title: "Project development",
    description: "Research and coordination as a project takes shape.",
  },
  {
    title: "Applied analytics",
    description: "Make complex datasets easier to use.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-skyline.jpg"
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Research for real business decisions"
        description="Start with the decision in front of you. We'll help define the scope and choose the right research."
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
              <span>See a sample brief</span>
            </Link>
          </>
        }
      />

      {/* 1. Three Lead Decision Services Up Front */}
      <section className="py-16 sm:py-22 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEAD_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="border border-border border-t-[3px] border-t-[#061E34] bg-card p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                        {svc.kicker}
                      </span>
                      <div className="size-9 bg-[#E5EDF5] dark:bg-muted text-[#061E34] dark:text-sky-300 flex items-center justify-center">
                        <Icon className="size-4.5" />
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#061E34] dark:text-white tracking-tight leading-snug">
                      {svc.title}
                    </h2>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={svc.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#167D3C] hover:text-[#061E34] dark:hover:text-white transition-colors group"
                    >
                      <span>{svc.cta}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Capabilities Strip */}
          <div className="pt-4 space-y-4">
            <h3 className="text-lg font-bold text-[#061E34] dark:text-white">
              Additional capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ADDITIONAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="p-6 border border-border bg-[#F4F7FA] dark:bg-card/60 space-y-1.5"
                >
                  <h4 className="text-base font-bold text-[#061E34] dark:text-white">
                    {cap.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Six Distinct Service Lines (Retained Verbatim Structure) */}
      <section className="py-16 sm:py-22 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#004B87]">
              Full Service Structure
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#061E34] dark:text-white tracking-tight">
              Six Distinct, Complementary Capabilities
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Stratum&apos;s research, intelligence, intermediation and digital-market activities are structured as distinct capabilities so clients can engage the exact support they need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_CATALOG.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="bg-background border border-border border-t-[3px] border-t-[#004B87] p-7 flex flex-col justify-between space-y-6 hover:border-[#061E34] transition-colors scroll-mt-28 relative"
              >
                {s.aliases?.map((alias) => (
                  <span key={alias} id={alias} className="absolute -top-28 left-0 pointer-events-none" />
                ))}

                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="font-mono text-sm font-bold text-[#167D3C]">
                      {s.number}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      Service Line
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#061E34] dark:text-white">
                    {s.name}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <Link
                    href={s.ctaHref}
                    className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#061E34] dark:text-sky-300 transition-colors"
                  >
                    <span>{s.ctaLabel}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="py-14 sm:py-16 bg-[#061E34] text-white border-b border-[#123A5D]">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ready to discuss your study?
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
