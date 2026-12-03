import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  TrendingUp,
  Users2,
  FlaskConical,
  Sparkles,
  Globe2,
  Handshake,
  CheckCircle2,
  Phone,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tailored Research — Strategic Solutions | Stratum",
  description:
    "Stratum offers tailored research to businesses and entrepreneurs seeking exclusive insights and intelligence on their brand, products, or target markets.",
};

interface SolutionItem {
  id: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  accent: string;
  iconBg: string;
  icon: React.ElementType;
  keyPoints: string[];
  deliverable: string;
  ctaLabel: string;
  ctaHref: string;
}

const STRATUM_SOLUTIONS: SolutionItem[] = [
  {
    id: "market-opportunity",
    number: "01",
    name: "Market Opportunity Intelligence",
    category: "Opportunity Sizing",
    tagline: "Identify, size, and quantify demand across emerging corridors.",
    description:
      "We help organisations evaluate commercial opportunities by analysing unmet consumer needs, competitive structure, informal trade distribution, and realistic demand across urban and regional nodes.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: TrendingUp,
    keyPoints: [
      "Informal vs. modern channel commercial sizing",
      "Category stockout & replacement brand checks",
      "Wholesaler margin & distributor pricing triangulation",
    ],
    deliverable: "Addressable Market Sizing Blueprint & Whitespace Map",
    ctaLabel: "Request Intelligence",
    ctaHref: "/contact?cta=REQUEST_INTELLIGENCE&solution=market-opportunity",
  },
  {
    id: "consumer-intelligence",
    number: "02",
    name: "Consumer Intelligence",
    category: "Consumer Behaviour",
    tagline: "Understand the drivers behind everyday purchasing decisions.",
    description:
      "Through targeted field and digital research, we uncover what consumers need, prefer, and experience—capturing the socio-cultural and economic dynamics behind everyday household basket allocation.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Users2,
    keyPoints: [
      "Household wallet share & inflation coping behavior",
      "Brand switching triggers & value-tier substitutions",
      "Price sensitivity & pack-size elasticity thresholds",
    ],
    deliverable: "Household Wallet Share & Elasticity Diagnostic",
    ctaLabel: "Commission Consumer Study",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&solution=consumer-intelligence",
  },
  {
    id: "product-concept-testing",
    number: "03",
    name: "Product & Concept Testing",
    category: "Formulation & Packaging",
    tagline: "Test formulations, packaging, and concepts before scaling.",
    description:
      "De-risk manufacturing and launch capital. We evaluate product concepts, recipe formulations, sensory characteristics, packaging ergonomics, and purchase intent across target demographic cohorts.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: FlaskConical,
    keyPoints: [
      "Localized flavour, aroma & sensory profile trials",
      "Packaging handling & sachet durability feedback",
      "Net purchase intent against incumbent leaders",
    ],
    deliverable: "Sensory Evaluation Diagnostic & Concept Scorecard",
    ctaLabel: "Test a New Concept",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&solution=product-testing",
  },
  {
    id: "brand-intelligence",
    number: "04",
    name: "Brand Intelligence & Tracking",
    category: "Brand Equity & Health",
    tagline: "Monitor perception, awareness, and competitive momentum.",
    description:
      "We establish structured tracking waves measuring unaided and aided awareness, brand consideration, customer sentiment, Net Promoter Scores (NPS), and competitive shifts across priority markets.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Sparkles,
    keyPoints: [
      "Brand recall conversion into physical shelf availability",
      "Customer advocacy & churn friction drivers",
      "Competitor promotional & positioning monitoring",
    ],
    deliverable: "Periodic Brand Health Tracker & NPS Index",
    ctaLabel: "Track Your Brand",
    ctaHref: "/contact?cta=COMMISSION_RESEARCH&solution=brand-tracking",
  },
  {
    id: "market-entry-expansion",
    number: "05",
    name: "Market Entry & Expansion",
    category: "Jurisdictional Roadmaps",
    tagline: "Explore new markets with grounded operational execution.",
    description:
      "Moving beyond high-level macroeconomic summaries, Stratum builds practical route-to-market roadmaps assessing regional trade frameworks, regulatory steps, local co-packers, and distributor unit economics.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Globe2,
    keyPoints: [
      "Standards, licensing & non-tariff barrier reviews",
      "Distributor capability & warehousing assessments",
      "Working capital & pricing structure planning",
    ],
    deliverable: "Route-to-Market Strategy & Partner Shortlist",
    ctaLabel: "Discuss Market Entry",
    ctaHref: "/contact?cta=DISCUSS_MARKET_ENTRY&solution=market-entry",
  },
  {
    id: "business-intermediation",
    number: "06",
    name: "Business & Investment Intermediation",
    category: "Bilateral Matchmaking",
    tagline: "Bridge commercial and investment gaps with vetted partners.",
    description:
      "Stratum operates structured B2B sourcing and partner facilitation desks—connecting enterprises, institutional investors, and vetted regional distributors or suppliers under mutual confidentiality agreements.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Handshake,
    keyPoints: [
      "Vetted regional commercial & co-investment introductions",
      "Counterparty readiness & site verification support",
      "Confidential deal room & partnership framing",
    ],
    deliverable: "Bilateral Partner Dossier & Deal Room Support",
    ctaLabel: "Explore Intermediation",
    ctaHref: "/contact?cta=EXPLORE_INVESTMENT&solution=business-intermediation",
  },
];

const PROBLEM_SOLVER_QUESTIONS = [
  {
    question: "Explore Market Opportunities",
    answer: "Understand market dynamics, consumer demand, competitive landscapes, and emerging whitespace before entering or expanding.",
    solutionId: "market-opportunity",
    serviceRef: "Intelligence",
  },
  {
    question: "Understand Consumer Behaviour",
    answer: "Discover what consumers need, prefer, and experience—and why they allocate household spend the way they do.",
    solutionId: "consumer-intelligence",
    serviceRef: "Research",
  },
  {
    question: "Meet Investors & Business Partners",
    answer: "Identify aligned investors, suppliers, distributors, and strategic commercial partners under structured confidentiality.",
    solutionId: "business-intermediation",
    serviceRef: "Intermediation",
  },
  {
    question: "Track Your Brand",
    answer: "Monitor brand health, awareness, perception, and competitive standing across key customer segments.",
    solutionId: "brand-intelligence",
    serviceRef: "Research",
  },
  {
    question: "Assess Customer Satisfaction",
    answer: "Hear directly from end-users and trade customers about friction points across your products and service delivery.",
    solutionId: "consumer-intelligence",
    serviceRef: "Research",
  },
  {
    question: "Test a New Product",
    answer: "Validate concepts, recipes, packaging formats, and pricing before committing major launch capital.",
    solutionId: "product-concept-testing",
    serviceRef: "Research",
  },
  {
    question: "Plan Regional Expansion",
    answer: "Evaluate distribution partners, regulatory steps, and pricing strategy before entering a new East African market.",
    solutionId: "market-entry-expansion",
    serviceRef: "Market Access",
  },
];

export default function SolutionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-consumer.jpg"
        breadcrumbs={[{ label: "Capabilities" }, { label: "Tailored Solutions" }]}
        eyebrow="Tailored Research Desk"
        title="Tailored Research Solutions"
        description="Stratum designs bespoke research and advisory mandates for enterprises, investors, and entrepreneurs seeking exclusive empirical intelligence on their brand, products, or target markets."
        actions={
          <>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#problem-solver"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <HelpCircle className="size-4" />
              <span>What Do You Need to Know?</span>
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <span>Our 6 Services</span>
            </Link>
          </>
        }
      />

      {/* Problem Solver Navigation */}
      <section id="problem-solver" className="py-16 sm:py-24 border-b border-border bg-background scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Decision-Led Scoping
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Tell Us What You Need to Understand. We&apos;ll Help You Find the Answer.
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Every engagement starts with a clear business question. Select the objective closest to your mandate to jump directly to the matching solution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {PROBLEM_SOLVER_QUESTIONS.map((item, idx) => (
              <a
                key={item.question}
                href={`#${item.solutionId}`}
                className="p-6 border border-border bg-card hover:border-[#004B87] transition-colors group flex flex-col justify-between space-y-4 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono border-b border-border pb-2.5">
                    <span className="font-semibold text-[#004B87]">0{idx + 1}</span>
                    <span className="text-muted-foreground uppercase">{item.serviceRef}</span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground group-hover:text-[#004B87] dark:group-hover:text-sky-300 transition-colors leading-snug">
                    {item.question}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[#004B87] flex items-center gap-1.5">
                  <span>Explore Solution</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Six Tailored Solutions */}
      <section className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
              Comprehensive Solution Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Six Tailored Solutions for Growth Markets
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Structured around the commercial realities facing brands, investors, and regional operators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STRATUM_SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.id}
                  id={sol.id}
                  className={`bg-background border border-border border-t-[3px] ${sol.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors scroll-mt-28`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${sol.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs font-semibold text-muted-foreground block">
                          Solution {sol.number}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#004B87]">
                          {sol.category}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl font-semibold tracking-tight text-foreground">
                        {sol.name}
                      </h3>
                      <p className="text-sm font-medium text-[#167D3C] dark:text-emerald-400">
                        {sol.tagline}
                      </p>
                    </div>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {sol.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-border">
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground block">
                        Core Focus Areas
                      </span>
                      <ul className="space-y-2">
                        {sol.keyPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground block">
                        Primary Deliverable
                      </span>
                      <span className="text-sm font-semibold text-foreground block">
                        {sol.deliverable}
                      </span>
                    </div>

                    <Link
                      href={sol.ctaHref}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors"
                    >
                      <span>{sol.ctaLabel}</span>
                      <ArrowRight className="size-4" />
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
              Nairobi Tailored Research Desk
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Understand the Market. Identify the Opportunity. Make Better Decisions.
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Whether you are entering a new market, launching a product, tracking your brand, or evaluating an investment thesis, Stratum provides independent evidence to guide your move.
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
            <a
              href="tel:+254721154382"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <Phone className="size-4 text-[#22C55E]" />
              <span>Call Nairobi HQ</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
