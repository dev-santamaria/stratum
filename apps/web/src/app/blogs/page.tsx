"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Calendar,
  Clock,
  Mail,
  Search,
  X,
  CheckCircle2,
} from "lucide-react";

export interface BlogPost {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  categoryFilter: "RETAIL" | "TRADE" | "HEALTHCARE" | "SUSTAINABILITY" | "SENSORY" | "ENTERPRISE";
  corridor: string;
  corridorFilter: "ALL" | "EAST_AFRICA" | "ASIA_AFRICA" | "REGIONAL_TRADE";
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  summary: string;
  keyTakeaway: string;
  fullBody: string[];
  image: string;
  tags: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-01",
    code: "STR-BLG-2026-00001",
    title: "Why Supermarket Audits Miss Traditional African Retail: The Informal Duka Reality",
    subtitle:
      "Conventional retail audits concentrate on organized hypermarkets, overlooking the neighborhood dukas, kiosks, and open-air markets driving daily household liquidity.",
    slug: "why-supermarket-audits-miss-african-retail",
    category: "Retail Telemetry & FMCG",
    categoryFilter: "RETAIL",
    corridor: "East Africa Corridors",
    corridorFilter: "EAST_AFRICA",
    author: "Stratum Retail Intelligence Desk",
    authorRole: "Nairobi Operations Desk",
    date: "October 2026",
    readTime: "7 min read",
    summary:
      "Multinational consumer brands routinely misjudge East African market share when relying solely on modern-trade scanner data. Across neighborhood dukas, inventory turnover is dictated by daily working-capital velocity and single-coin pack architecture.",
    keyTakeaway:
      "Single-coin packaging aligned with daily household cash outlays reduces duka stockout risk and accelerates working-capital turns compared to bulk-only SKUs.",
    fullBody: [
      "For decades, global consumer goods conglomerates entering Sub-Saharan Africa have relied on syndicated retail audit methodologies imported from OECD economies. Those approaches prioritize optical barcode scanning in modern supermarket chains—capturing only a narrow slice of everyday household spend across East Africa.",
      "The majority of staple consumer commerce flows through traditional trade: neighborhood dukas, roadside kiosks, and daily neighborhood markets. Here, shelf stocking decisions are governed directly by merchant working-capital constraints.",
      "When a neighborhood merchant operates on tight daily replenishment budgets, slow-moving bulk packages tie up vital cash. Products engineered into moisture-resistant, single-coin denominations turn over rapidly and stay consistently in stock.",
      "Understanding East African consumer demand requires moving beyond mall-based scanner reports to structured human fieldwork, direct counter audits, and subnational wholesale price tracking.",
    ],
    image: "/images/landing-kiosk.jpg",
    tags: ["Informal Trade", "FMCG Velocity", "East Africa Retail", "Pack Architecture"],
  },
  {
    id: "blog-02",
    code: "STR-BLG-2026-00002",
    title: "The Urban E-Waste Challenge: Closing Literacy and Collection Gaps in Hardware Hubs",
    subtitle:
      "Examining informal electronics repair clusters, battery disposal practices, and practical economic incentives for circular collection.",
    slug: "the-e-waste-deficit-african-megacities",
    category: "Sustainability & Circular Economy",
    categoryFilter: "SUSTAINABILITY",
    corridor: "East Africa Urban Hubs",
    corridorFilter: "EAST_AFRICA",
    author: "Environmental Governance & Materials Practice",
    authorRole: "Sustainability Desk • Nairobi HQ",
    date: "September 2026",
    readTime: "8 min read",
    summary:
      "Rapid smartphone and solar hardware adoption has expanded secondary repair ecosystems across urban hubs—yet formal drop-off infrastructure and consumer disposal literacy lag sharply behind.",
    keyTakeaway:
      "Behavioral shifts in battery and hardware recycling depend on practical commercial incentives—such as trade-in vouchers or mobile-money deposit refunds at convenient drop-off nodes.",
    fullBody: [
      "Accelerating hardware access—smartphones, laptops, and off-grid solar batteries—has created vibrant urban repair ecosystems across East Africa's commercial corridors.",
      "However, both households and informal repair technicians often lack nearby authorized collection centers for hazardous lithium-ion cells and obsolete circuit boards.",
      "Policy mandates alone rarely shift disposal behavior in cash-first economies. Designing circular collection programs that align merchant and consumer economics through trade-in discounts or instant mobile-money credits makes safe diversion commercially sustainable.",
    ],
    image: "/images/landing-consumer.jpg",
    tags: ["E-Waste", "Circular Economy", "Electronics Repair", "Urban Sustainability"],
  },
  {
    id: "blog-03",
    code: "STR-BLG-2026-00003",
    title: "The South-South Trade Corridor: Structuring Direct Factory Audits and NDA Deal Rooms",
    subtitle:
      "Why regional wholesale importers are replacing opaque middlemen with verified factory inspections and milestone escrow.",
    slug: "south-south-trade-china-africa-manufacturing",
    category: "Bilateral Trade & Sourcing",
    categoryFilter: "TRADE",
    corridor: "Asia-Africa Trade Corridor",
    corridorFilter: "ASIA_AFRICA",
    author: "Asia-Africa Bilateral Intermediation Desk",
    authorRole: "Commercial Intermediation • Nairobi HQ",
    date: "September 2026",
    readTime: "9 min read",
    summary:
      "Direct sourcing between Asian manufacturing hubs and East African ports unlocks major margin improvements—provided buyers enforce factory verification, clear technical specs, and structured bilateral escrow.",
    keyTakeaway:
      "Pre-shipment factory audits paired with milestone escrow substantially reduce cargo specification disputes and port demurrage exposure.",
    fullBody: [
      "Commercial trade between Asian manufacturing belts and East African gateways is increasingly driven by private African wholesalers sourcing hardware, solar components, and industrial packaging directly from source factories.",
      "Relying on unverified trading intermediaries introduces severe operational hazards: undisclosed subcontracting, inconsistent raw material grades, and costly arrival disputes at maritime ports.",
      "Structured Deal Rooms under mutual NDAs—combining on-site facility verification, audited logistics credentials, and milestone-based settlement escrow—protect institutional balance sheets on both sides of the corridor.",
    ],
    image: "/images/landing-port.jpg",
    tags: ["Asia-Africa Corridor", "Direct Sourcing", "Factory Audits", "Escrow"],
  },
  {
    id: "blog-04",
    code: "STR-BLG-2026-00004",
    title: "Pharmaceutical Supply Chains in East Africa: Cold-Chain Integrity From Port to Clinic",
    subtitle:
      "Addressing thermal stability vulnerabilities along overland transit corridors through continuous logger telemetry and pre-aligned documentation.",
    slug: "indian-pharmaceuticals-africa-cold-chain",
    category: "Healthcare & Pharmaceuticals",
    categoryFilter: "HEALTHCARE",
    corridor: "Asia-Africa Trade Corridor",
    corridorFilter: "ASIA_AFRICA",
    author: "Healthcare & Pharmaceutical Advisory Practice",
    authorRole: "Pharma Supply Chain Desk • Nairobi HQ",
    date: "August 2026",
    readTime: "8 min read",
    summary:
      "While WHO-GMP manufacturing ensures quality at the factory gate, overland port-to-warehouse transit delays can jeopardize temperature-sensitive formulations unless monitored end to end.",
    keyTakeaway:
      "Continuous IoT temperature logger auditing paired with pre-cleared customs documentation minimizes thermal excursion losses during inland distribution.",
    fullBody: [
      "Generic essential medicines imported from Asian production centers form a cornerstone of East African healthcare supply.",
      "Even when batch quality is certified prior to export, customs bottlenecks and inconsistent cold-plug infrastructure along inland routes create acute thermal excursion risks.",
      "Leading healthcare distributors mitigate these risks through continuous sensor telemetry, audited cold-chain logistics partners, and proactive regulatory dossier harmonization.",
    ],
    image: "/images/landing-breakfast.jpg",
    tags: ["Pharma Cold-Chain", "Healthcare Logistics", "Quality Assurance"],
  },
  {
    id: "blog-05",
    code: "STR-BLG-2026-00005",
    title: "Vernacular Sensory Testing: Why Product Formulations Require Local Dialect IDIs",
    subtitle:
      "How conducting blind taste booths in Swahili and regional languages reveals palate and texture nuances invisible to English questionnaires.",
    slug: "sensory-testing-local-dialects-fmcg-formulation",
    category: "Sensory & Consumer Psychology",
    categoryFilter: "SENSORY",
    corridor: "East Africa Corridors",
    corridorFilter: "EAST_AFRICA",
    author: "Qualitative Moderation & Behavioral Practice",
    authorRole: "Sensory Research Desk • Nairobi HQ",
    date: "August 2026",
    readTime: "6 min read",
    summary:
      "Introducing a food or beverage formulation without mother-tongue sensory moderation risks misreading sweetness, mouthfeel, and real-world household preparation rituals.",
    keyTakeaway:
      "Evaluating formulations in everyday preparation contexts and native dialects surfaces honest palate objections before costly commercial scale-up.",
    fullBody: [
      "Standardized English rating scales frequently flatten rich vernacular vocabulary describing aroma, sweetness, thickness, and aftertaste.",
      "When moderated in local languages—and tested under realistic water and temperature preparation conditions rather than artificial hotel conference rooms—respondents articulate concrete product adjustments that directly strengthen repeat-purchase potential.",
    ],
    image: "/images/landing-market-produce.jpg",
    tags: ["Sensory Testing", "Vernacular IDIs", "Food Formulation"],
  },
  {
    id: "blog-06",
    code: "STR-BLG-2026-00006",
    title: "Applied A.I. in African Mid-Market Enterprises: Pragmatic Workflows Over Legacy Migrations",
    subtitle:
      "How regional teams are adopting conversational commerce and workplace AI tools to raise operational productivity.",
    slug: "ai-super-intelligence-african-enterprise-strategy",
    category: "Enterprise Technology & Strategy",
    categoryFilter: "ENTERPRISE",
    corridor: "Regional Trade Desks",
    corridorFilter: "REGIONAL_TRADE",
    author: "Stratum A.I. & Data Practice",
    authorRole: "Applied Intelligence Desk • Nairobi HQ",
    date: "July 2026",
    readTime: "7 min read",
    summary:
      "Rather than waiting on multi-year ERP overhauls, pragmatic African enterprises are training staff on modern AI tools and deploying localized workflows over mobile messaging rails.",
    keyTakeaway:
      "Structured staff AI enablement combined with clean localized data delivers faster operational returns than generic off-the-shelf software rollouts.",
    fullBody: [
      "Enterprise AI adoption in emerging markets follows a mobile-first, pragmatic path: automating customer ordering on WhatsApp, accelerating document synthesis, and cleaning raw field data.",
      "Through Stratum A.I., we pair applied econometric data refinement with hands-on corporate workplace AI training so teams build durable digital capability safely.",
    ],
    image: "/images/landing-executive.jpg",
    tags: ["Enterprise AI", "Workplace Enablement", "Digital Infrastructure"],
  },
];

export default function BlogsPage() {
  const [selectedCorridor, setSelectedCorridor] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeReadingModal, setActiveReadingModal] = useState<BlogPost | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [subscribedSuccess, setSubscribedSuccess] = useState<boolean>(false);

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCorridor =
      selectedCorridor === "ALL" || post.corridorFilter === selectedCorridor;
    const matchesCategory =
      selectedCategory === "ALL" || post.categoryFilter === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCorridor && matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS[0];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim().length > 3) {
      setSubscribedSuccess(true);
      setTimeout(() => {
        setSubscribedSuccess(false);
        setNewsletterEmail("");
      }, 4000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        backgroundImage="/images/landing-kiosk.jpg"
        eyebrow="Stratum Editorial Desk • Nairobi HQ"
        title="Editorial Analysis & Field Dispatches"
        description="Long-form analytical essays, methodological perspectives, and sector dispatches exploring consumer behavior, informal retail velocity, and bilateral trade across emerging corridors."
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: "Editorial Blogs" },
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
            <Link
              href="/research-briefs"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/35 text-white hover:bg-white/10 text-sm font-medium transition-colors"
            >
              <span>Methodology Blueprints</span>
            </Link>
          </>
        }
      />

      {/* Featured Lead Dispatch */}
      <section className="py-14 lg:py-20 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Featured Lead Essay
            </span>
            <span className="font-mono text-muted-foreground">{featuredPost.code}</span>
          </div>

          <div className="bg-card border border-border grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px] bg-muted">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#167D3C]">
                    {featuredPost.category}
                  </span>
                  <span>&bull;</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" /> {featuredPost.date}
                  </span>
                  <span>&bull;</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="editorial-serif text-2xl sm:text-3xl font-semibold text-foreground leading-snug">
                  {featuredPost.title}
                </h2>

                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {featuredPost.subtitle}
                </p>

                <div className="p-4 bg-[#F4F7FA] dark:bg-muted/40 border-l-[3px] border-l-[#167D3C] space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#004B87]">
                    Key Perspective
                  </span>
                  <p className="text-sm font-medium text-foreground leading-relaxed">
                    {featuredPost.keyTakeaway}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border">
                <div className="text-xs text-muted-foreground">
                  {featuredPost.author} &bull; {featuredPost.authorRole}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReadingModal(featuredPost)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#002B49] hover:bg-[#004B87] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Read Full Essay</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Editorial Archive */}
      <section id="all-essays" className="py-16 lg:py-20 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Editorial Archive
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
                Published Essays &amp; Dispatches ({filteredPosts.length})
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search essays, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>

          {/* Clean Filter Rows */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "ALL", label: "All Practices" },
              { id: "RETAIL", label: "Retail & FMCG" },
              { id: "TRADE", label: "Trade & Sourcing" },
              { id: "HEALTHCARE", label: "Healthcare" },
              { id: "SUSTAINABILITY", label: "Circular Economy" },
              { id: "SENSORY", label: "Sensory Science" },
              { id: "ENTERPRISE", label: "Enterprise AI" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#002B49] text-white border-[#002B49]"
                    : "bg-card text-foreground border-border hover:border-[#004B87]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-card border border-border stratum-card-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted border-b border-border">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#004B87]">
                        {post.category}
                      </span>
                      <span className="font-mono text-muted-foreground">{post.readTime}</span>
                    </div>

                    <h3 className="editorial-serif text-xl font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{post.date}</span>
                  <button
                    type="button"
                    onClick={() => setActiveReadingModal(post)}
                    className="font-semibold text-sm text-[#004B87] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Essay</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Dispatch Newsletter */}
      <section className="py-16 bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container max-w-2xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
            <Mail className="size-4" />
            <span>Executive Intelligence Dispatch</span>
          </div>
          <h2 className="editorial-serif text-2xl sm:text-3xl font-semibold text-foreground">
            Receive New Stratum Dispatches &amp; Polling Briefings
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Concise field perspectives, methodology notes, and newly published sector studies from our Nairobi editorial desk.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="pt-2 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Work email address"
              className="flex-1 px-4 py-3 border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#002B49] hover:bg-[#004B87] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              Subscribe
            </button>
          </form>

          {subscribedSuccess && (
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#167D3C]">
              <CheckCircle2 className="size-4" />
              <span>Subscription request recorded. Thank you.</span>
            </p>
          )}
        </div>
      </section>

      {/* Editorial Reading Modal (Source Serif 4 Long-Form Reader) */}
      {activeReadingModal && (
        <div
          className="fixed inset-0 z-50 bg-[#061829]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveReadingModal(null)}
        >
          <div
            className="bg-background border border-border max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background border-b border-border px-6 sm:px-8 py-4 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">
                {activeReadingModal.code} &bull; {activeReadingModal.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveReadingModal(null)}
                className="p-1.5 text-muted-foreground hover:text-foreground border border-border cursor-pointer"
                aria-label="Close article"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="space-y-3">
                <h2 className="editorial-serif text-2xl sm:text-4xl font-semibold text-foreground leading-tight">
                  {activeReadingModal.title}
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {activeReadingModal.subtitle}
                </p>
                <div className="text-xs text-muted-foreground pt-1 border-t border-border">
                  {activeReadingModal.author} &bull; {activeReadingModal.date} &bull; {activeReadingModal.readTime}
                </div>
              </div>

              <div className="p-5 bg-[#F4F7FA] dark:bg-muted/40 border-l-[3px] border-l-[#167D3C] space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#004B87]">
                  Key Takeaway
                </span>
                <p className="text-sm font-medium text-foreground leading-relaxed">
                  {activeReadingModal.keyTakeaway}
                </p>
              </div>

              <div className="editorial-serif space-y-5 text-[17px] text-foreground/95 leading-[1.8]">
                {activeReadingModal.fullBody.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {activeReadingModal.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-[#F4F7FA] border border-border text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact?cta=COMMISSION_RESEARCH"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#002B49] hover:bg-[#004B87] text-white text-sm font-semibold"
                >
                  <span>Discuss This Topic With Our Desk</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
