import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  ShoppingBag,
  Landmark,
  Cpu,
  Sprout,
  Stethoscope,
  Factory,
  Zap,
  PhoneCall,
  Truck,
  Hotel,
  Tv,
  Package,
  Building,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industries — Market Intelligence Across 13 Commercial Sectors | Stratum",
  description:
    "Stratum provides specialized market research and intelligence across Consumer & Retail, Financial Services, Technology, Agriculture, Healthcare, Energy, and more.",
};

interface IndustryItem {
  index: string;
  id: string;
  name: string;
  icon: React.ElementType;
  headline: string;
  description: string;
}

const INDUSTRIES_CATALOG: IndustryItem[] = [
  {
    index: "01",
    id: "consumer-retail",
    name: "Consumer & Retail",
    icon: ShoppingBag,
    headline: "Uncovering Retail Flows Across Informal and Modern Trade",
    description:
      "From neighborhood dukas and open-air kiosks to modern retail chains, we capture ground-truth off-shelf velocity, stockout frequencies, and brand loyalty across traditional trade—combining GPS-verified outlet audits, price sensitivity checks, and wholesaler margin mapping.",
  },
  {
    index: "02",
    id: "financial-services",
    name: "Financial Services & Fintech",
    icon: Landmark,
    headline: "Mobile Money Adoption, Micro-Credit & Merchant Acceptance",
    description:
      "We evaluate the transition between cash and digital rails across informal and formal corridors—benchmarking merchant mobile money acceptance, fee friction, SME cashflow cycles, and agency banking penetration.",
  },
  {
    index: "03",
    id: "technology",
    name: "Technology & Digital Platforms",
    icon: Cpu,
    headline: "Platform Adoption, Last-Mile Logistics & B2B SaaS Demand",
    description:
      "We analyze technology adoption thresholds, digital platform unit economics, and software willingness-to-pay through structured decision-maker interviews, last-mile route observations, and real-world usability testing.",
  },
  {
    index: "04",
    id: "agriculture-food",
    name: "Agriculture & Food Systems",
    icon: Sprout,
    headline: "Value Chain Mapping, Post-Harvest Cold Storage & Inputs",
    description:
      "We investigate farm-gate price realization, aggregator margin structures, post-harvest losses, and agricultural input distribution corridors across farmer cooperatives and regional produce hubs.",
  },
  {
    index: "05",
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    icon: Stethoscope,
    headline: "Medicine Availability, Pharmacy Audits & Clinic Procurement",
    description:
      "We study pharmaceutical supply availability, community clinic procurement patterns, OTC brand substitution, and out-of-pocket patient healthcare behavior to support compliant healthcare access.",
  },
  {
    index: "06",
    id: "manufacturing",
    name: "Manufacturing & Industrial Goods",
    icon: Factory,
    headline: "Plant Capacity Readiness, Input Sourcing & AfCFTA Alignment",
    description:
      "We assess regional manufacturing demand, raw material input dynamics, industrial energy cost pressure, co-packer capability, and cross-border trade readiness under AfCFTA frameworks.",
  },
  {
    index: "07",
    id: "energy",
    name: "Energy, Renewables & Utilities",
    icon: Zap,
    headline: "Commercial Solar Feasibility, Off-Grid Demand & Tariffs",
    description:
      "We analyze commercial and industrial (C&I) solar demand, grid reliability, decentralized mini-grid economics, and household willingness-to-pay for clean energy and PAYG appliances.",
  },
  {
    index: "08",
    id: "telecommunications",
    name: "Telecommunications & Connectivity",
    icon: PhoneCall,
    headline: "Fiber Feasibility, Device Financing & Data Affordability",
    description:
      "We evaluate subnational connectivity spend, smart device financing adoption, fiber-to-the-home demand, and mobile operator perception across urban and peri-urban markets.",
  },
  {
    index: "09",
    id: "mobility-transport",
    name: "Mobility, Logistics & Transport",
    icon: Truck,
    headline: "Corridor Freight Economics, EV Fleets & Transit Efficiency",
    description:
      "We track cross-border logistics friction, freight rate benchmarks, urban mobility adoption, and total-cost-of-ownership comparisons for commercial electric and conventional fleets.",
  },
  {
    index: "10",
    id: "hospitality-tourism",
    name: "Hospitality & Tourism",
    icon: Hotel,
    headline: "Corporate Lodging Trends, Guest Sentiment & Conference Demand",
    description:
      "We measure corporate travel demand, regional conference preferences, leisure expenditure, and guest experience drivers across key East African business and tourism destinations.",
  },
  {
    index: "11",
    id: "media-entertainment",
    name: "Media & Entertainment",
    icon: Tv,
    headline: "Audience Measurement, Local Language Audio & Creator Impact",
    description:
      "We study vernacular radio and digital listenership, streaming retention, content discovery habits, and ad-recall performance to guide media programming and commercial sponsorship.",
  },
  {
    index: "12",
    id: "consumer-products",
    name: "Consumer Products & Personal Care",
    icon: Package,
    headline: "Sachet Formats, Formulation Fit & Daily Household Spend",
    description:
      "We examine daily personal care routines, small-pack price thresholds, ingredient preferences, and retail shelf turns via in-home pantry studies and sensory concept testing.",
  },
  {
    index: "13",
    id: "real-estate",
    name: "Real Estate & Construction",
    icon: Building,
    headline: "Housing Demand, Building Material Pricing & Commercial Yield",
    description:
      "We track hardware and building material pricing, residential rental demand, mortgage affordability barriers, and commercial space utilization through developer, contractor, and tenant research.",
  },
];

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-port.jpg"
        breadcrumbs={[{ label: "Capabilities" }, { label: "Industries" }]}
        eyebrow="Sector Practice Coverage"
        title="Market Intelligence Across Diverse Commercial Sectors"
        description="Our research methodologies adapt to the structural realities of each sector—capturing both macroeconomic supply dynamics and localized consumer and B2B purchasing habits."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Discuss Your Sector Mandate</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Explore Our 6 Services</span>
            </Link>
          </>
        }
      />

      {/* Sector Quick-Jump Directory */}
      <section className="py-5 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-[0.12em] text-muted-foreground mr-2">
            Jump to Sector:
          </span>
          {INDUSTRIES_CATALOG.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="px-2.5 py-1 text-xs font-medium text-foreground bg-background border border-border hover:border-[#004B87] hover:text-[#004B87] transition-colors"
            >
              {ind.name}
            </a>
          ))}
        </div>
      </section>

      {/* Industries Matrix */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              13 Dedicated Practice Areas
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Sector Expertise Grounded in Emerging Market Dynamics
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              In fast-growing economies, imported assumptions frequently break down. We design sector-specific protocols tailored to unmapped trade channels, local regulations, and diverse household economics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {INDUSTRIES_CATALOG.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.id}
                  id={ind.id}
                  className="p-7 border border-border border-t-[3px] border-t-[#002B49] bg-card hover:border-[#004B87] transition-colors flex flex-col justify-between space-y-6 group scroll-mt-28"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-3.5">
                      <div className="size-10 bg-[#002B49]/8 dark:bg-primary/15 text-[#002B49] dark:text-sky-300 flex items-center justify-center group-hover:bg-[#002B49] group-hover:text-white transition-colors">
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {ind.index}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-foreground group-hover:text-[#004B87] dark:group-hover:text-sky-300 transition-colors">
                      {ind.name}
                    </h3>

                    <p className="text-sm font-medium text-[#167D3C] dark:text-emerald-400 leading-snug">
                      {ind.headline}
                    </p>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {ind.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={`/contact?industry=${ind.id}`}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#002B49] dark:text-sky-300 transition-colors"
                    >
                      <span>Commission {ind.name} Study</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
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
              Custom Sector Research
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Need Intelligence in a Niche or Adjacent Commercial Sector?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Our multidisciplinary research desk designs custom survey instruments, regulatory scans, and B2B partner vetting for specialized value chains.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Talk to Industry Desk</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>View 6 Service Lines</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
