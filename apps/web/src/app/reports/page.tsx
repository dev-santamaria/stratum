"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  FileSpreadsheet,
  FileText,
  LayoutGrid,
  List,
  Phone,
  Search,
  Users2,
} from "lucide-react";

type ReportCategory = "ALL" | "RETAIL" | "FINTECH" | "TRADE" | "HEALTHCARE" | "ENERGY";

interface ReportScope {
  id: string;
  code: string;
  category: Exclude<ReportCategory, "ALL">;
  sector: string;
  region: string;
  type: string;
  title: string;
  summary: string;
  included: string[];
}

const REPORT_TYPES = [
  {
    index: "01",
    title: "Custom Commissioned Reports",
    icon: Compass,
    description:
      "Built exclusively for your organization to answer a specific commercial question—such as pricing, brand positioning, or customer satisfaction.",
  },
  {
    index: "02",
    title: "Sector & Market Studies",
    icon: BarChart3,
    description:
      "Structured studies examining competition, demand drivers, and retail or B2B distribution dynamics across key East African industries.",
  },
  {
    index: "03",
    title: "Market-Entry & Feasibility Dossiers",
    icon: FileText,
    description:
      "Practical groundwork evaluating local channels, regulatory steps, and partner readiness before launching a product or entering a new region.",
  },
];

const REPORT_CATALOG: ReportScope[] = [
  {
    id: "rep-01",
    code: "STR-RPT-01",
    category: "RETAIL",
    sector: "Consumer Goods & Retail",
    region: "Kenya & East Africa",
    type: "Sector Study Scope",
    title: "Informal Retail & Neighborhood Duka Distribution Study",
    summary:
      "Examines how everyday consumer goods move through neighborhood dukas and open-air kiosks—covering pack-size velocity, shelf availability, and wholesale margins.",
    included: [
      "Traditional vs. modern retail channel overview",
      "Retail pricing & pack-size sensitivity breakdown",
      "Actionable distribution recommendations",
    ],
  },
  {
    id: "rep-02",
    code: "STR-RPT-02",
    category: "FINTECH",
    sector: "Financial Services & Payments",
    region: "Kenya Urban & Peri-Urban",
    type: "Sector Study Scope",
    title: "Mobile Money & Small-Merchant Payment Behavior Study",
    summary:
      "Evaluates everyday payment preferences across consumers and small merchants, comparing cash usage, mobile money fees, and digital credit adoption.",
    included: [
      "Merchant digital payment acceptance factors",
      "Shopper behavior on low-value daily purchases",
      "Product design & onboarding takeaways",
    ],
  },
  {
    id: "rep-03",
    code: "STR-RPT-03",
    category: "TRADE",
    sector: "Cross-Border Trade & Sourcing",
    region: "East Africa Trade Corridors",
    type: "Feasibility Dossier",
    title: "Regional Distribution & Cross-Border Sourcing Playbook",
    summary:
      "A practical reference for importers and regional brands evaluating distributor capability, supplier vetting checklists, and route-to-market cost structures.",
    included: [
      "Counterparty & supplier verification framework",
      "Channel margin & landed-cost structure review",
      "Key regulatory & logistics checkpoints",
    ],
  },
  {
    id: "rep-04",
    code: "STR-RPT-04",
    category: "HEALTHCARE",
    sector: "Healthcare & Pharmaceuticals",
    region: "Kenya & Regional",
    type: "Sector Study Scope",
    title: "Pharmacy Procurement & Healthcare Supply Chain Report",
    summary:
      "Assesses medicine availability, independent pharmacy ordering patterns, and cold-chain handling gaps across urban and upcountry clinics.",
    included: [
      "Clinic & pharmacy supplier selection drivers",
      "Stockout patterns & substitution behavior",
      "Cold-chain reliability & distribution findings",
    ],
  },
  {
    id: "rep-05",
    code: "STR-RPT-05",
    category: "ENERGY",
    sector: "Clean Energy & Sustainability",
    region: "East Africa",
    type: "Feasibility Dossier",
    title: "Off-Grid Solar Adoption & Urban E-Waste Readiness Study",
    summary:
      "Analyzes household and small-business demand for solar lighting kits alongside consumer attitudes toward safe battery and electronics recycling.",
    included: [
      "Willingness-to-pay for solar home & shop kits",
      "Informal repair & battery disposal behaviors",
      "Commercial trade-in & collection models",
    ],
  },
];

const DELIVERABLES_INCLUDED = [
  {
    title: "Executive Summary Deck",
    description: "Clear visual slides highlighting key findings and strategic recommendations for leadership.",
    icon: FileText,
  },
  {
    title: "Clean Supporting Data",
    description: "Structured summary tables and spreadsheets (Excel/CSV) backing every chart in the report.",
    icon: FileSpreadsheet,
  },
  {
    title: "Methodology Appendix",
    description: "Transparent explanation of sample framing, field locations, and data cleaning steps.",
    icon: CheckCircle2,
  },
  {
    title: "Team Walkthrough Session",
    description: "An online debrief with our Nairobi analysts to answer questions and discuss next steps.",
    icon: Users2,
  },
];

export default function ReportsPage() {
  const [activeCategory, setActiveCategory] = useState<ReportCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REPORT_CATALOG.filter((rep) => {
      const matchesCat = activeCategory === "ALL" || rep.category === activeCategory;
      const matchesSearch =
        !q ||
        rep.title.toLowerCase().includes(q) ||
        rep.summary.toLowerCase().includes(q) ||
        rep.sector.toLowerCase().includes(q) ||
        rep.code.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        backgroundImage="/images/landing-skyline.jpg"
        eyebrow="Stratum Research Reports"
        title="Clear, Decision-Ready Market Reports"
        description="Explore the types of research reports Stratum produces across East African sectors—or commission a custom study tailored directly to your business question."
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: "Research Reports" },
        ]}
        editorialSerif
        actions={
          <>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
            >
              <span>Commission a Custom Report</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#reports-directory"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Browse Study Scopes</span>
            </a>
          </>
        }
      />

      {/* 1. Simple 3-Column Explainer: Types of Reports */}
      <section className="py-14 sm:py-18 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              How Our Reports Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Three Report Formats Built for Clarity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REPORT_TYPES.map((rt) => {
              const Icon = rt.icon;
              return (
                <div
                  key={rt.index}
                  className="bg-background border border-border border-t-[3px] border-t-[#002B49] p-6 sm:p-7 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="size-9 bg-[#002B49] text-white flex items-center justify-center">
                      <Icon className="size-4.5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {rt.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{rt.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {rt.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Clean, Easy-to-Scan Reports Directory */}
      <section id="reports-directory" className="py-16 sm:py-24 bg-background border-b border-border scroll-mt-24 flex-1">
        <div className="institutional-container space-y-8">
          <div className="space-y-4 border-b border-border pb-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                  Available Report Scopes
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                  Sector Studies &amp; Commissionable Reports ({filteredReports.length})
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search reports or sector..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                  />
                </div>

                <div className="inline-flex border border-border bg-background rounded-[2px] overflow-hidden shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`px-3 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-[#002B49] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <LayoutGrid className="size-3.5" />
                    <span className="hidden sm:inline">Grid</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`px-3 py-2 text-xs font-semibold border-l border-border inline-flex items-center gap-1.5 cursor-pointer ${
                      viewMode === "list"
                        ? "bg-[#002B49] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <List className="size-3.5" />
                    <span className="hidden sm:inline">List</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "ALL", label: "All Sectors" },
                { id: "RETAIL", label: "Consumer & Retail" },
                { id: "FINTECH", label: "Financial Services" },
                { id: "TRADE", label: "Cross-Border Trade" },
                { id: "HEALTHCARE", label: "Healthcare" },
                { id: "ENERGY", label: "Clean Energy" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id as ReportCategory)}
                  className={`px-3.5 py-1.5 rounded-[2px] text-xs font-semibold border transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#002B49] text-white border-[#002B49]"
                      : "bg-background text-foreground border-border hover:border-[#004B87]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReports.map((rep) => (
                <article
                  key={rep.id}
                  className="border border-border border-t-[3px] border-t-[#004B87] bg-card p-7 flex flex-col justify-between space-y-6 hover:border-[#002B49] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs border-b border-border pb-3">
                      <span className="font-mono font-semibold text-[#004B87]">{rep.code}</span>
                      <span className="text-muted-foreground">{rep.type}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#167D3C]">
                        {rep.sector} &middot; {rep.region}
                      </span>
                      <h3 className="editorial-serif text-xl font-semibold text-foreground leading-snug">
                        {rep.title}
                      </h3>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {rep.summary}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-border">
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground block">
                        What&apos;s Covered
                      </span>
                      <ul className="space-y-1.5">
                        {rep.included.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={`/contact?cta=REQUEST_INTELLIGENCE&report=${encodeURIComponent(
                        `${rep.code}: ${rep.title}`
                      )}`}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                    >
                      <span>Request Report / Scope</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReports.map((rep) => (
                <article
                  key={rep.id}
                  className="border border-border border-l-4 border-l-[#002B49] bg-card p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#004B87] transition-colors"
                >
                  <div className="space-y-2.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-mono font-semibold text-[#004B87]">{rep.code}</span>
                      <span className="text-border">|</span>
                      <span className="font-semibold text-[#167D3C]">{rep.sector}</span>
                      <span className="text-border">|</span>
                      <span className="text-muted-foreground">{rep.region}</span>
                      <span className="text-border">|</span>
                      <span className="text-muted-foreground">{rep.type}</span>
                    </div>
                    <h3 className="editorial-serif text-xl font-semibold text-foreground">
                      {rep.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {rep.summary}
                    </p>
                  </div>

                  <Link
                    href={`/contact?cta=REQUEST_INTELLIGENCE&report=${encodeURIComponent(
                      `${rep.code}: ${rep.title}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors shrink-0"
                  >
                    <span>Request Report</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. What Every Report Includes */}
      <section className="py-14 sm:py-20 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
              Deliverable Standard
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              What Every Report Delivery Includes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERABLES_INCLUDED.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 border border-border bg-background space-y-3">
                  <Icon className="size-5 text-[#004B87]" />
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Custom Research Desk
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Need a Report Built Around Your Exact Market Question?
            </h2>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              Reach out to our team in Nairobi to discuss a custom study scope, timeline, and budget.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Commission a Report</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="tel:+254721154382"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <Phone className="size-4 text-[#22C55E]" />
              <span>+254 721 154382</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
