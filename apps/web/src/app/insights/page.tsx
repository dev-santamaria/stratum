import React from "react";
import Link from "next/link";
import Image from "next/image";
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
    "Practical notes on market entry, distribution and investment decisions from Stratum Research Ltd in Nairobi, Kenya.",
};

export default function InsightsPage() {
  const leadNote = BLOG_POSTS[0];
  const supportingArticles = BLOG_POSTS.slice(1, 4);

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

      {/* Primary Featured Field Note + 3 Articles (Exact PDF Page 6 Pattern) */}
      <section className="py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          {/* Lead Field Note */}
          <Link
            href={`/blogs/${leadNote.slug}`}
            className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-[#F4F7FA] dark:bg-card hover:border-[#004B87] transition-colors overflow-hidden group"
          >
            <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[300px] bg-[#061E34] overflow-hidden">
              <Image
                src={leadNote.image}
                alt={leadNote.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#167D3C]">
                  <span>Field Note / {leadNote.corridor}</span>
                  <span className="text-muted-foreground font-normal">&middot; {leadNote.date}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#061E34] dark:text-white group-hover:text-[#004B87] transition-colors leading-snug">
                  {leadNote.title}
                </h2>

                <p className="text-base text-muted-foreground leading-relaxed">
                  {leadNote.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between text-sm">
                <span className="text-xs text-muted-foreground">
                  {leadNote.author} &middot; {leadNote.readMinutes} min read
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#004B87]">
                  <span>Read field note</span>
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* 3 Supporting Articles */}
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
                      Article &middot; {art.corridor}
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
      </section>

      {/* Secondary Library Links (Blogs, Research Briefs, Reports, Polls) */}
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
