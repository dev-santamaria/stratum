"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  LayoutGrid,
  List,
  Lock,
  Search,
  X,
} from "lucide-react";

type BriefSector = "ALL" | "RETAIL" | "FINTECH" | "HEALTHCARE" | "AGRIBUSINESS" | "TRADE";

interface ResearchBriefTeaser {
  id: string;
  code: string;
  sector: Exclude<BriefSector, "ALL">;
  sectorLabel: string;
  region: string;
  title: string;
  image: string;
  shortBrief: string;
  questionsCovered: string[];
  whoItHelps: string;
}

const RESEARCH_BRIEFS: ResearchBriefTeaser[] = [
  {
    id: "brief-informal-retail",
    code: "STR-BRF-01",
    sector: "RETAIL",
    sectorLabel: "Consumer & Informal Retail",
    region: "Kenya & East Africa",
    title: "Traditional Duka & Neighborhood Kiosk Distribution Dynamics",
    image: "/images/landing-kiosk.jpg",
    shortBrief:
      "A concise overview examining how neighborhood shopkeepers manage daily restocking, pack-size demand, and shelf availability across traditional retail trade—where formal supermarket data leaves major blind spots.",
    questionsCovered: [
      "How working-capital limits influence daily SKU restocking in neighborhood dukas",
      "Which pack sizes and price points move fastest under everyday cash budgets",
      "Where distribution gaps and recurring stockouts occur outside formal chains",
    ],
    whoItHelps: "FMCG manufacturers, distributors, and brand managers evaluating informal retail reach.",
  },
  {
    id: "brief-mobile-payments",
    code: "STR-BRF-02",
    sector: "FINTECH",
    sectorLabel: "Financial Services & Payments",
    region: "Kenya Urban & Peri-Urban",
    title: "Small-Ticket Digital Payments vs. Cash Usage in Everyday Retail",
    image: "/images/landing-nairobi-skyline.jpg",
    shortBrief:
      "An executive teaser exploring how transaction fees, network reliability, and merchant settlement preferences shape whether everyday shoppers pay via mobile money or physical cash.",
    questionsCovered: [
      "Key friction points discouraging digital payments on low-value daily purchases",
      "How small merchants weigh mobile-money liquidity against cash-in-hand",
      "Adoption drivers for merchant QR codes and digital micro-credit tools",
    ],
    whoItHelps: "Fintech teams, payment providers, banks, and retail merchant platforms.",
  },
  {
    id: "brief-agri-cold-chain",
    code: "STR-BRF-03",
    sector: "AGRIBUSINESS",
    sectorLabel: "Agriculture & Food Systems",
    region: "East Africa Produce Corridors",
    title: "Post-Harvest Handling & Wholesale Price Margins in Fresh Produce",
    image: "/images/landing-market-produce.jpg",
    shortBrief:
      "A structured brief examining where value is gained or lost between smallholder farms, county aggregators, and urban wholesale markets—and where practical storage improvements make commercial sense.",
    questionsCovered: [
      "Typical intermediary layers between farm-gate pricing and urban retail shelves",
      "Primary drivers of post-harvest spoilage along key transport routes",
      "Commercial appetite for shared cold storage and direct off-take contracts",
    ],
    whoItHelps: "Agribusiness operators, food processors, impact investors, and logistics firms.",
  },
  {
    id: "brief-pharma-supply",
    code: "STR-BRF-04",
    sector: "HEALTHCARE",
    sectorLabel: "Healthcare & Pharmaceuticals",
    region: "Kenya & Regional",
    title: "Community Pharmacy Procurement & Essential Medicine Availability",
    image: "/images/landing-breakfast.jpg",
    shortBrief:
      "A brief framing how independent clinics and neighborhood pharmacies source essential medicines, navigate supplier lead times, and manage stockouts across urban and upcountry towns.",
    questionsCovered: [
      "Supplier selection criteria among independent pharmacy owners",
      "Common causes of regional stockouts and brand substitution at the counter",
      "Logistics and cold-chain priorities for temperature-sensitive products",
    ],
    whoItHelps: "Pharmaceutical distributors, healthtech platforms, and healthcare supply planners.",
  },
  {
    id: "brief-cross-border-sourcing",
    code: "STR-BRF-05",
    sector: "TRADE",
    sectorLabel: "Cross-Border Trade & Sourcing",
    region: "East Africa & Global Suppliers",
    title: "De-Risking Direct B2B Supplier Vetting & Import Logistics",
    image: "/images/landing-port.jpg",
    shortBrief:
      "A concise brief outlining practical due-diligence steps regional wholesalers use to vet overseas factories, align product specifications, and prevent arrival disputes before scaling import volumes.",
    questionsCovered: [
      "Common commercial failure points when onboarding new international suppliers",
      "Pre-shipment inspection and specification sign-off practices",
      "How structured counterparty screening protects importer working capital",
    ],
    whoItHelps: "Importers, wholesale traders, hardware distributors, and sourcing teams.",
  },
  {
    id: "brief-consumer-sensory",
    code: "STR-BRF-06",
    sector: "RETAIL",
    sectorLabel: "Product & Sensory Research",
    region: "Kenya",
    title: "Pre-Launch Concept & Packaging Readiness for Local Consumer Brands",
    image: "/images/landing-consumer.jpg",
    shortBrief:
      "A practical teaser on validating product taste, fragrance, packaging durability, and price expectations with real target shoppers before committing manufacturing runs.",
    questionsCovered: [
      "Evaluating local palate preferences and daily household preparation habits",
      "Identifying packaging durability issues in real transport and retail conditions",
      "Testing price-value perception against established incumbent brands",
    ],
    whoItHelps: "Consumer startups, food & beverage producers, and personal-care brands.",
  },
];

const SECTORS: { id: BriefSector; label: string }[] = [
  { id: "ALL", label: "All Briefs" },
  { id: "RETAIL", label: "Consumer & Retail" },
  { id: "FINTECH", label: "Financial Services" },
  { id: "AGRIBUSINESS", label: "Agribusiness" },
  { id: "HEALTHCARE", label: "Healthcare" },
  { id: "TRADE", label: "Cross-Border Trade" },
];

export default function ResearchBriefsPage() {
  const [activeSector, setActiveSector] = useState<BriefSector>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedBrief, setSelectedBrief] = useState<ResearchBriefTeaser | null>(null);

  const filteredBriefs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESEARCH_BRIEFS.filter((b) => {
      const matchesSector = activeSector === "ALL" || b.sector === activeSector;
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.shortBrief.toLowerCase().includes(q) ||
        b.sectorLabel.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q);
      return matchesSector && matchesSearch;
    });
  }, [activeSector, searchQuery]);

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
        eyebrow="Executive Summaries & Study Teasers"
        title="Research Briefs"
        description="Concise overviews of key commercial questions we study across Kenya and East Africa. We publish short briefs publicly—reach out to request a detailed brief or commission a custom study for your organization."
        actions={
          <>
            <Link
              href="/contact?cta=REQUEST_INTELLIGENCE"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Request a Detailed Brief</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Read Full Editorial Blogs</span>
            </Link>
          </>
        }
      />

      {/* How Research Briefs Work Strip */}
      <section className="py-6 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
          <div className="flex items-start gap-3">
            <FileText className="size-5 text-[#004B87] shrink-0 mt-0.5" />
            <p className="text-muted-foreground">
              <strong className="text-foreground">How Research Briefs work:</strong> Each card below shares the executive scope and key questions. For detailed data, methodology notes, or a custom study tailored to your brand, click{" "}
              <strong className="text-foreground">Request Detailed Brief</strong>.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground shrink-0">
            <Lock className="size-3.5 text-[#167D3C]" />
            Full briefs shared on request
          </span>
        </div>
      </section>

      {/* Filter Toolbar & Briefs Catalog */}
      <section className="py-14 sm:py-20 bg-background border-b border-border flex-1">
        <div className="institutional-container space-y-8">
          <div className="space-y-4 border-b border-border pb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {SECTORS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSector(s.id)}
                    className={`px-3.5 py-1.5 rounded-[2px] text-xs font-semibold border transition-colors cursor-pointer ${
                      activeSector === s.id
                        ? "bg-[#002B49] text-white border-[#002B49]"
                        : "bg-background text-foreground border-border hover:border-[#004B87]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search briefs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                  />
                </div>

                <div className="inline-flex border border-border bg-background rounded-[2px] overflow-hidden shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    title="Grid View"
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
                    title="List View"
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
          </div>

          {filteredBriefs.length === 0 ? (
            <div className="p-12 border border-border bg-[#F4F7FA] dark:bg-card text-center space-y-3 max-w-lg mx-auto">
              <h3 className="text-lg font-semibold text-foreground">No briefs found</h3>
              <p className="text-sm text-muted-foreground">
                Try clearing your filter or request a custom brief on your specific topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveSector("ALL");
                }}
                className="px-5 py-2.5 rounded-[2px] bg-[#002B49] text-white text-sm font-semibold cursor-pointer"
              >
                Show All Briefs
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBriefs.map((brief) => (
                <article
                  key={brief.id}
                  className="border border-border bg-card hover:border-[#004B87] transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div
                      onClick={() => setSelectedBrief(brief)}
                      className="relative aspect-[16/9] w-full bg-[#002B49] border-b border-border overflow-hidden cursor-pointer"
                    >
                      <Image
                        src={brief.image}
                        alt={brief.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <span className="absolute top-3 left-3 bg-[#002B49]/90 text-white font-mono text-[11px] font-semibold px-2.5 py-1">
                        {brief.code}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-background/95 text-foreground text-[11px] font-semibold px-2.5 py-0.5 border border-border">
                        Executive Brief
                      </span>
                    </div>

                    <div className="p-6 space-y-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold uppercase tracking-[0.1em] text-[#004B87]">
                          {brief.sectorLabel}
                        </span>
                        <span className="text-muted-foreground">{brief.region}</span>
                      </div>

                      <h3
                        onClick={() => setSelectedBrief(brief)}
                        className="editorial-serif text-xl font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors cursor-pointer"
                      >
                        {brief.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {brief.shortBrief}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-border flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedBrief(brief)}
                      className="text-xs font-semibold text-foreground hover:text-[#004B87] cursor-pointer"
                    >
                      Preview Outline
                    </button>
                    <Link
                      href={`/contact?cta=REQUEST_INTELLIGENCE&brief=${encodeURIComponent(
                        `${brief.code}: ${brief.title}`
                      )}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#167D3C] hover:underline"
                    >
                      <span>Request Full Brief</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {filteredBriefs.map((brief) => (
                <article
                  key={brief.id}
                  className="border border-border bg-card hover:border-[#004B87] transition-colors grid grid-cols-1 md:grid-cols-12 overflow-hidden group"
                >
                  <div
                    onClick={() => setSelectedBrief(brief)}
                    className="md:col-span-4 lg:col-span-3 relative min-h-[190px] bg-[#002B49] cursor-pointer overflow-hidden"
                  >
                    <Image
                      src={brief.image}
                      alt={brief.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono font-semibold text-[#004B87]">{brief.code}</span>
                        <span className="text-border">|</span>
                        <span className="font-semibold uppercase tracking-[0.1em] text-[#167D3C]">
                          {brief.sectorLabel}
                        </span>
                        <span className="text-border">|</span>
                        <span className="text-muted-foreground">{brief.region}</span>
                      </div>

                      <h3
                        onClick={() => setSelectedBrief(brief)}
                        className="editorial-serif text-xl sm:text-2xl font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors cursor-pointer"
                      >
                        {brief.title}
                      </h3>

                      <p className="text-[15px] text-muted-foreground leading-relaxed">
                        {brief.shortBrief}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedBrief(brief)}
                        className="px-4 py-2 rounded-[2px] border border-border hover:border-[#004B87] text-xs font-semibold text-foreground cursor-pointer"
                      >
                        Preview Outline
                      </button>
                      <Link
                        href={`/contact?cta=REQUEST_INTELLIGENCE&brief=${encodeURIComponent(
                          `${brief.code}: ${brief.title}`
                        )}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-xs font-semibold transition-colors"
                      >
                        <span>Request Detailed Brief</span>
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brief Outline Preview Modal */}
      {selectedBrief && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedBrief(null)}
        >
          <div
            className="bg-background border border-border border-t-[3px] border-t-[#002B49] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBrief(null)}
              aria-label="Close brief outline"
              className="absolute top-5 right-5 p-2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="space-y-2 border-b border-border pb-4 pr-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="font-semibold text-[#004B87]">{selectedBrief.code}</span>
                <span>&middot;</span>
                <span className="text-[#167D3C] font-semibold">{selectedBrief.sectorLabel}</span>
                <span>&middot;</span>
                <span className="text-muted-foreground">{selectedBrief.region}</span>
              </div>
              <h3 className="editorial-serif text-2xl font-semibold text-foreground leading-snug">
                {selectedBrief.title}
              </h3>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground block">
                  Brief Overview
                </span>
                <p>{selectedBrief.shortBrief}</p>
              </div>

              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground block">
                  Key Questions Addressed in the Detailed Brief
                </span>
                <ul className="space-y-2">
                  {selectedBrief.questionsCovered.map((q) => (
                    <li key={q} className="flex items-start gap-2.5 text-foreground/90">
                      <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 border border-border bg-[#F4F7FA] dark:bg-card space-y-1">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#004B87] block">
                  Best Suited For
                </span>
                <p className="text-foreground">{selectedBrief.whoItHelps}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-muted-foreground">
                Full detailed briefs are shared directly upon request.
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedBrief(null)}
                  className="px-4 py-2.5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href={`/contact?cta=REQUEST_INTELLIGENCE&brief=${encodeURIComponent(
                    `${selectedBrief.code}: ${selectedBrief.title}`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                >
                  <span>Request Full Brief</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <section className="py-16 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Custom Briefs &amp; Deep-Dives
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Need a Detailed Brief on Your Specific Sector?
            </h2>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              Tell us the decision you are working on—our team in Nairobi will prepare a tailored brief or research scope for your organization.
            </p>
          </div>
          <Link
            href="/contact?cta=REQUEST_INTELLIGENCE"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Request a Detailed Brief</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
