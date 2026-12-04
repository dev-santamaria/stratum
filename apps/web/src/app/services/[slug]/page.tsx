import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

interface ServiceDetailConfig {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaParam: string;
  serviceParam: string;
  questions: { q: string; a: string }[];
  deliverableTitle: string;
  deliverableItems: string[];
  note: string;
}

const SERVICE_DETAILS: Record<string, ServiceDetailConfig> = {
  feasibility: {
    slug: "feasibility",
    eyebrow: "Market entry & feasibility",
    title: "Test the opportunity before you invest.",
    subtitle:
      "For businesses and investors deciding whether, where or how to expand into an African market.",
    ctaParam: "DISCUSS_MARKET_ENTRY",
    serviceParam: "05_MARKET_ACCESS",
    questions: [
      {
        q: "Is there enough demand?",
        a: "Estimate the addressable market and test the assumptions.",
      },
      {
        q: "How would we reach buyers?",
        a: "Compare sales channels, competitors and potential partners.",
      },
      {
        q: "What could change the decision?",
        a: "Identify cost, operating and regulatory questions to verify.",
      },
    ],
    deliverableTitle: "A decision memo",
    deliverableItems: [
      "Demand and pricing assumptions",
      "Channel and competitor summary",
      "Key gaps, risks and verification needs",
      "Recommended next steps",
    ],
    note: "Timing and methods depend on the market, the sample and the decision.",
  },
  "market-research": {
    slug: "market-research",
    eyebrow: "Market research & fieldwork",
    title: "Understand buyers, pricing and channels before you commit.",
    subtitle:
      "For brands, enterprises and institutions that need grounded primary evidence rather than broad regional averages.",
    ctaParam: "COMMISSION_RESEARCH",
    serviceParam: "01_RESEARCH",
    questions: [
      {
        q: "What do buyers actually want and pay for?",
        a: "Measure consumer needs, purchasing habits and price sensitivity across formal and informal channels.",
      },
      {
        q: "How do competitors perform on the shelf?",
        a: "Audit local availability, pack sizes, competitor pricing and retailer feedback directly in target areas.",
      },
      {
        q: "Will a new product or message resonate?",
        a: "Test concepts, packaging and positioning with target customers before committing production capital.",
      },
    ],
    deliverableTitle: "A market brief & supporting data",
    deliverableItems: [
      "Customer and buyer behaviour findings",
      "Competitor pricing and channel summary",
      "Clean supporting tables and survey summaries",
      "Clear record of sources, assumptions and limitations",
    ],
    note: "Sample design, coverage and turnaround are agreed around the specific decision you need to make.",
  },
  "partner-due-diligence": {
    slug: "partner-due-diligence",
    eyebrow: "Partner due diligence",
    title: "Verify local counterparts before you sign.",
    subtitle:
      "For companies and investors screening distributors, suppliers or local implementation partners.",
    ctaParam: "STRATEGIC_PARTNER",
    serviceParam: "04_INTERMEDIATION",
    questions: [
      {
        q: "Who can actually cover the target market?",
        a: "Map active distributors, suppliers or operating partners and compare their real geographic reach.",
      },
      {
        q: "Do they have the operating capacity claimed?",
        a: "Check facilities, channel relationships, commercial track record and reference feedback.",
      },
      {
        q: "What should be verified before contracting?",
        a: "Highlight commercial gaps, governance questions and follow-up checks to resolve prior to signing.",
      },
    ],
    deliverableTitle: "A partner screening matrix",
    deliverableItems: [
      "Shortlisted candidate profiles and market coverage",
      "Operating capacity and channel fit comparison",
      "Key risks and independent evidence to verify",
      "Recommended follow-up questions for commercial discussions",
    ],
    note: "Scope and verification depth depend on the sector, geography and transaction structure.",
  },
};

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = SERVICE_DETAILS[slug];
  if (!detail) {
    return { title: "Service Not Found — Stratum Research Ltd" };
  }
  return {
    title: `${detail.eyebrow} — Stratum Research Ltd`,
    description: detail.subtitle,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = SERVICE_DETAILS[slug];

  if (!detail) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="paper"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: detail.eyebrow },
        ]}
        eyebrow={detail.eyebrow}
        title={detail.title}
        description={detail.subtitle}
      />

      {/* Two-Column Scope & Deliverable Layout (Exact PDF Page 3 Pattern) */}
      <main className="flex-1 py-14 sm:py-20 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Questions we help answer (7 cols) */}
            <div className="lg:col-span-7 border border-border bg-card p-7 sm:p-9 space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-[#061E34] dark:text-white">
                Questions we help answer
              </h2>

              <div className="divide-y divide-border">
                {detail.questions.map((item) => (
                  <div key={item.q} className="py-5 first:pt-0 last:pb-0 space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {item.q}
                    </h3>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: What you receive (5 cols) */}
            <aside className="lg:col-span-5 border border-border border-t-[3px] border-t-[#167D3C] bg-[#F4F7FA] dark:bg-card p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                  What you receive
                </span>
                <h2 className="text-2xl font-bold text-[#061E34] dark:text-white">
                  {detail.deliverableTitle}
                </h2>
              </div>

              <ul className="space-y-3">
                {detail.deliverableItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] font-medium text-foreground">
                    <CheckCircle2 className="size-4.5 text-[#167D3C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-muted-foreground pt-2 border-t border-border">
                {detail.note}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] border-2 border-[#061E34] dark:border-sky-300 bg-background text-[#061E34] dark:text-white hover:bg-[#061E34] hover:text-white text-sm font-semibold transition-colors"
                >
                  <span>See a sample brief</span>
                </Link>
                <Link
                  href={`/contact?cta=${detail.ctaParam}&service=${detail.serviceParam}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
                >
                  <span>Commission a Study</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </aside>
          </div>

          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:underline"
            >
              <ArrowLeft className="size-4" />
              <span>Back to all services</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Bottom CTA Bar */}
      <section className="py-14 sm:py-16 bg-[#061E34] text-white border-b border-[#123A5D]">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Have a market or project in mind?
          </h2>
          <Link
            href={`/contact?cta=${detail.ctaParam}&service=${detail.serviceParam}`}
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
