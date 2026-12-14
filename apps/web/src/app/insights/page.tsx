import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { BLOG_POSTS } from "@/lib/blogs-data";
import { ArrowRight, BookOpen, FileText, BarChart3, Vote } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights — What We're Watching in African Markets | Stratum Research Ltd",
  description:
    "Market intelligence notes, public-source research samples, and practical perspectives on market entry, distribution and investment decisions in Africa.",
};

export default function InsightsPage() {
  const supportingArticles = BLOG_POSTS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-kiosk.jpg"
        breadcrumbs={[{ label: "Insights" }]}
        eyebrow="Insights"
        title="What we're watching in African markets."
        description="Practical notes on market entry, distribution and investment decisions."
      />

      {/* Featured Published Market Intelligence & Research Sample (No Unapproved Cover Images) */}
      <section className="py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead Featured Market Intelligence Note (7 cols) */}
            <Link
              href="/insights/dangote-lamu-refinery-kenyan-businesses"
              className="lg:col-span-7 bg-[#061E34] text-white border border-[#123A5D] border-t-4 border-t-[#167D3C] p-8 sm:p-10 flex flex-col justify-between space-y-6 hover:border-[#22C55E] transition-colors group"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-bold uppercase tracking-[0.14em] text-emerald-300">
                    Market Intelligence
                  </span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="text-slate-300">Kenya</span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="text-slate-300">7 December 2026</span>
                </div>

                <h2 className="editorial-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight group-hover:text-emerald-200 transition-colors">
                  What Dangote’s Lamu refinery could mean for Kenyan businesses
                </h2>

                <p className="text-base text-slate-200 leading-relaxed">
                  Three opportunities Kenyan businesses can assess around the Lamu refinery, and the evidence to look for before committing capital.
                </p>
              </div>

              <div className="pt-5 border-t border-white/15 flex items-center justify-between text-sm">
                <span className="text-xs text-slate-300">Stratum Research Ltd.</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <span>Read market note</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* Featured Live Public-Source Research Sample (5 cols) */}
            <Link
              href="/insights/nairobi-e-waste-collection-assessment"
              className="lg:col-span-5 bg-[#E9F2EB] dark:bg-[#0E2820] border border-[#C6D7CB] dark:border-border border-t-4 border-t-[#061E34] p-8 sm:p-10 flex flex-col justify-between space-y-6 hover:border-[#167D3C] transition-colors group"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold uppercase tracking-[0.12em] text-[#167D3C] dark:text-emerald-300">
                    Research Sample &middot; Public-Source Study
                  </span>
                </div>

                <h2 className="editorial-serif text-2xl font-bold text-[#061E34] dark:text-white leading-snug group-hover:text-[#004B87] dark:group-hover:text-emerald-200 transition-colors">
                  Can Nairobi’s offices and campuses support reliable e-waste collection?
                </h2>

                <p className="text-sm sm:text-[15px] text-[#26463D] dark:text-slate-200 leading-relaxed">
                  A preliminary market assessment of retired institutional IT equipment in Nairobi County.
                </p>

                <div className="pt-2 border-t border-[#C6D7CB] dark:border-white/15 text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#265C4A] dark:text-emerald-300 block">
                    Recommendation
                  </span>
                  <span className="text-base font-bold text-[#061E34] dark:text-white">
                    Verify supply before piloting.
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#C6D7CB] dark:border-white/15 flex items-center justify-between text-sm">
                <span className="text-xs text-[#305B49] dark:text-slate-300">December 2026</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#167D3C] dark:text-emerald-300">
                  <span>Read sample study</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>

          {/* Practical Field Notes & Essays */}
          <div className="space-y-5 pt-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold text-[#061E34] dark:text-white">
                Field Notes &amp; Working Guides
              </h3>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#004B87] hover:underline"
              >
                <span>View all essays</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {supportingArticles.map((art) => (
                <Link
                  key={art.id}
                  href={`/blogs/${art.slug}`}
                  className="border border-border border-t-[3px] border-t-[#061E34] bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-[#004B87] transition-colors group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-[0.12em] text-[#167D3C]">
                        {art.corridor}
                      </span>
                      <span className="font-mono text-muted-foreground">{art.readMinutes} min</span>
                    </div>

                    <h3 className="text-xl font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87] transition-colors leading-snug">
                      {art.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {art.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{art.date}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#004B87]">
                      <span>Read article</span>
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Library Links */}
      <section className="py-14 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link
              href="/blogs"
              className="p-6 border border-border bg-background hover:border-[#004B87] transition-colors space-y-2.5 group"
            >
              <BookOpen className="size-5 text-[#004B87]" />
              <h3 className="text-base font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87]">
                All Editorial Blogs
              </h3>
              <p className="text-sm text-muted-foreground">
                Search, filter and switch between Grid, List and Archive views.
              </p>
            </Link>

            <Link
              href="/research-briefs"
              className="p-6 border border-border bg-background hover:border-[#004B87] transition-colors space-y-2.5 group"
            >
              <FileText className="size-5 text-[#167D3C]" />
              <h3 className="text-base font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87]">
                Research Briefs
              </h3>
              <p className="text-sm text-muted-foreground">
                Concise topic overviews with full briefs shared upon request.
              </p>
            </Link>

            <Link
              href="/reports"
              className="p-6 border border-border bg-background hover:border-[#004B87] transition-colors space-y-2.5 group"
            >
              <BarChart3 className="size-5 text-[#004B87]" />
              <h3 className="text-base font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87]">
                Research Reports
              </h3>
              <p className="text-sm text-muted-foreground">
                Custom reports, sector studies and market-entry dossiers.
              </p>
            </Link>

            <Link
              href="/polls"
              className="p-6 border border-border bg-background hover:border-[#004B87] transition-colors space-y-2.5 group"
            >
              <Vote className="size-5 text-[#167D3C]" />
              <h3 className="text-base font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87]">
                Stratum Polls
              </h3>
              <p className="text-sm text-muted-foreground">
                How Stratum Polls works plus interactive sample polls.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="py-14 sm:py-16 bg-[#061E34] text-white border-b border-[#123A5D]">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Have a question specific to your market?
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
