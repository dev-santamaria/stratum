"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ResearchStudioWrapper } from "@/components/research/research-studio-wrapper";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Search,
  Phone,
} from "lucide-react";

interface ReportItem {
  id: string;
  code: string;
  title: string;
  sector: string;
  corridor: string;
  corridorFilter: "ALL" | "EAST_AFRICA" | "WEST_AFRICA" | "SOUTHERN_AFRICA" | "ASIA_AFRICA";
  classification: string;
  methodology: string;
  executiveSummary: string;
  focusAreas: string[];
  availability: string;
}

const REPORTS: ReportItem[] = [
  {
    id: "rep-01",
    code: "REP-FMCG-26",
    title: "East Africa FMCG & Informal Retail Price Velocity Study",
    sector: "Consumer Goods & Informal Retail",
    corridor: "East Africa Corridor",
    corridorFilter: "EAST_AFRICA",
    classification: "Sector Research Blueprint",
    methodology: "GPS-geofenced retail kiosk census, weekly price sweeps, and wholesale margin triangulation",
    executiveSummary:
      "Structured empirical study framework auditing traditional neighborhood dukas, informal kiosks, and open-air markets to evaluate off-shelf availability, price resistance thresholds, and single-coin SKU velocity.",
    focusAreas: [
      "Traditional duka vs. modern retail share decomposition",
      "Subnational price dispersion between coastal ports and inland towns",
      "Cold-chain and replenishment working-capital velocity modeling",
    ],
    availability: "Available for Custom Commissioning & Licensing",
  },
  {
    id: "rep-02",
    code: "REP-FIN-26",
    title: "East Africa Mobile Money & Household Purchasing Telemetry",
    sector: "Financial Telemetry & Payments",
    corridor: "East Africa (Nairobi & Northern Corridor)",
    corridorFilter: "EAST_AFRICA",
    classification: "Telemetry Framework",
    methodology: "Longitudinal household expenditure tracking combined with merchant POS & mobile-money intercepts",
    executiveSummary:
      "Examines the interaction between mobile money liquidity, merchant tap-to-pay adoption, digital micro-credit, and daily FMCG basket allocation across Kenya, Tanzania, Uganda, and Rwanda.",
    focusAreas: [
      "Peri-urban and urban merchant cashless acceptance drivers",
      "Basket-size elasticity under mobile liquidity vs. physical cash",
      "Cross-border payment friction along the Northern Corridor",
    ],
    availability: "Available for Custom Commissioning & Licensing",
  },
  {
    id: "rep-03",
    code: "REP-ENV-26",
    title: "Urban E-Waste & Circular Hardware Disposal Study",
    sector: "Circular Economy & Hardware",
    corridor: "East & Regional Urban Hubs",
    corridorFilter: "EAST_AFRICA",
    classification: "Empirical Study Scope",
    methodology: "Field intercepts across electronics repair clusters, waste aggregators, and urban retail markets",
    executiveSummary:
      "Investigates consumer awareness of lithium-ion battery hazards, informal smartphone repair ecosystems, and the commercial viability of deposit-return and trade-in voucher programs.",
    focusAreas: [
      "Consumer e-waste literacy and disposal behavior baselines",
      "Proximity gaps in authorized municipal drop-off infrastructure",
      "Economic incentive modeling for mobile-money trade-in vouchers",
    ],
    availability: "Available for Custom Commissioning & Licensing",
  },
  {
    id: "rep-04",
    code: "REP-TRD-26",
    title: "Asia-Africa Bilateral Sourcing & Distributor Due Diligence Dossier",
    sector: "Bilateral Trade & Sourcing",
    corridor: "Asia-Africa Trade Desk",
    corridorFilter: "ASIA_AFRICA",
    classification: "Deal Room Dossier",
    methodology: "Supplier verification checklists, port customs workflow reviews, and Tier-1 warehouse audits",
    executiveSummary:
      "Strategic commercial guide for African importers and Asian exporters covering direct factory verification, AfCFTA tariff roadmaps, and escrow-protected Deal Room structuring.",
    focusAreas: [
      "Pre-shipment factory quality verification protocols",
      "Port clearance and inland transit bottleneck benchmarking",
      "Counterparty vetting and milestone escrow frameworks",
    ],
    availability: "Available for Deal Room Clients",
  },
  {
    id: "rep-05",
    code: "REP-HLT-26",
    title: "Pharmaceutical Cold-Chain Integrity & Distribution Study",
    sector: "Healthcare & Pharmaceuticals",
    corridor: "Asia-Africa Corridor (India to East Africa)",
    corridorFilter: "ASIA_AFRICA",
    classification: "Specialized Study Scope",
    methodology: "IoT thermal logger audits, regulatory filing harmonization reviews, and pharmacy interviews",
    executiveSummary:
      "Maps generic essential medicine supply chains from manufacturing hubs to inland healthcare warehouses, identifying thermal excursion vulnerabilities and authentication protocols.",
    focusAreas: [
      "Thermal excursion risk mapping along port-to-interior routes",
      "Packaging authentication and anti-counterfeit verification",
      "Regional regulatory approval harmonization across EAC, ECOWAS, and SADC",
    ],
    availability: "Available for Custom Commissioning",
  },
  {
    id: "rep-06",
    code: "REP-SNS-26",
    title: "Vernacular Sensory & Formulation Testing Benchmark",
    sector: "Food Formulation & Beverages",
    corridor: "East & West Africa Corridors",
    corridorFilter: "WEST_AFRICA",
    classification: "Sensory Methodology",
    methodology: "Central-location blind taste booths, mother-tongue depth interviews, and climate shelf stress tests",
    executiveSummary:
      "Demonstrates how vernacular sensory moderation uncovers palate, sweetness, mouthfeel, and preparation-ritual nuances missed by standardized English questionnaires.",
    focusAreas: [
      "Flavor and sweetness calibration across socio-economic tiers",
      "Packaging durability under tropical heat and humidity",
      "Repeat-purchase intent validation prior to commercial launch",
    ],
    availability: "Available for Custom Commissioning",
  },
];

export default function ReportsPage() {
  const [selectedCorridor, setSelectedCorridor] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredReports = REPORTS.filter((rep) => {
    const matchesCorridor =
      selectedCorridor === "ALL" || rep.corridorFilter === selectedCorridor;
    const matchesSearch =
      searchQuery === "" ||
      rep.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.corridor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.executiveSummary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCorridor && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        backgroundImage="/images/landing-skyline.jpg"
        eyebrow="Stratum Research Reports & Sector Dossiers"
        title="Empirical Market Studies & Sector Research Architectures"
        description="Explore Stratum's structured sector dossiers, telemetry frameworks, and bespoke study architectures across East Africa and South-South commercial corridors."
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: "Research Reports" },
        ]}
        editorialSerif
        actions={
          <>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#002B49] hover:bg-slate-100 text-sm font-semibold transition-colors"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#dossiers-directory"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/35 text-white hover:bg-white/10 text-sm font-medium transition-colors"
            >
              <span>Browse Sector Studies</span>
            </a>
          </>
        }
      />

      {/* Interactive Telemetry Studio */}
      <section className="py-14 lg:py-20 bg-[#F4F7FA] dark:bg-card/40 border-b border-border scroll-mt-20" id="telemetry-studio">
        <div className="institutional-container space-y-6">
          <div className="space-y-1.5 border-b border-border pb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Interactive Data Preview
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Empirical Telemetry Explorer
            </h2>
          </div>

          <div className="border border-border bg-card p-5 sm:p-8">
            <ResearchStudioWrapper />
          </div>
        </div>
      </section>

      {/* Dossiers Directory */}
      <section className="py-16 lg:py-20 bg-background border-b border-border scroll-mt-20" id="dossiers-directory">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Studies &amp; Dossiers Directory
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Showing {filteredReports.length} Research Studies &amp; Blueprints
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search studies or sectors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] w-60 sm:w-64"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "ALL", label: "All" },
                  { id: "EAST_AFRICA", label: "East Africa" },
                  { id: "WEST_AFRICA", label: "West Africa" },
                  { id: "ASIA_AFRICA", label: "Asia-Africa" },
                ].map((corridor) => (
                  <button
                    key={corridor.id}
                    type="button"
                    onClick={() => setSelectedCorridor(corridor.id)}
                    className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedCorridor === corridor.id
                        ? "bg-[#002B49] text-white border-[#002B49]"
                        : "bg-card text-foreground border-border hover:border-[#004B87]"
                    }`}
                  >
                    {corridor.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredReports.map((rep) => (
              <article
                key={rep.id}
                className="p-7 sm:p-8 border border-border border-t-[3px] border-t-[#002B49] bg-card stratum-card-hover flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3.5 text-xs">
                    <span className="font-mono font-semibold text-[#004B87]">{rep.code}</span>
                    <span className="font-semibold uppercase tracking-wider text-[#167D3C]">
                      {rep.classification}
                    </span>
                  </div>

                  <h3 className="editorial-serif text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                    {rep.title}
                  </h3>

                  <div className="text-xs font-medium text-muted-foreground flex items-center gap-2">
                    <Globe2 className="size-3.5 text-[#004B87] shrink-0" />
                    <span>{rep.corridor} &bull; {rep.sector}</span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                    {rep.executiveSummary}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-border">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
                      Core Analytical Scope
                    </span>
                    {rep.focusAreas.map((area) => (
                      <div key={area} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                        <span className="leading-snug">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">{rep.availability}</span>
                  <Link
                    href={`/contact?cta=COMMISSION_RESEARCH&report=${rep.code}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#002B49] hover:bg-[#004B87] text-white text-sm font-medium transition-colors"
                  >
                    <span>Request Dossier</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Commissioning Banner */}
      <section className="py-16 bg-[#002B49] text-white">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Bespoke Research Commissioning
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Need a Custom Quantitative or Qualitative Study?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Our Nairobi advisory desk designs custom empirical studies, IRB/ethics-compliant fieldwork protocols, and market entry diagnostics tailored to your commercial decision.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#002B49] hover:bg-slate-100 text-sm font-semibold transition-colors"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/35 text-white hover:bg-white/10 text-sm font-medium transition-colors"
            >
              <Phone className="size-4" />
              <span>Contact Nairobi HQ</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
