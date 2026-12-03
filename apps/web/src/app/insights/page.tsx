import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { BLOG_POSTS } from "@/lib/blogs-data";
import {
  FileText,
  BookOpen,
  Vote,
  BarChart3,
  ArrowRight,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Insights Hub — Blogs, Research Briefs, Polls & Reports | Stratum",
  description:
    "Explore Stratum's editorial blogs, concise research briefs, sample polls, and commissionable market reports.",
};

const INSIGHT_STREAMS = [
  {
    index: "01",
    title: "Editorial Blogs",
    description:
      "Full-length essays and field perspectives examining traditional retail, consumer behavior, sourcing, and enterprise strategy.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: BookOpen,
    ctaHref: "/blogs",
    ctaLabel: "Read Editorial Blogs",
  },
  {
    index: "02",
    title: "Research Briefs",
    description:
      "Concise executive teasers summarizing key commercial questions we investigate—with full briefs available on direct request.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: FileText,
    ctaHref: "/research-briefs",
    ctaLabel: "Browse Research Briefs",
  },
  {
    index: "03",
    title: "Research Reports",
    description:
      "Decision-ready custom reports, sector studies, and market-entry dossiers built around clear methodology and clean data.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: BarChart3,
    ctaHref: "/reports",
    ctaLabel: "Explore Reports",
  },
  {
    index: "04",
    title: "Stratum Polls",
    description:
      "Learn how Stratum runs online and field-assisted polls, and try our interactive sample poll demonstrations.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Vote,
    ctaHref: "/polls",
    ctaLabel: "Visit Stratum Polls",
  },
];

export default function InsightsPage() {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        editorialSerif
        backgroundImage="/images/landing-kiosk.jpg"
        breadcrumbs={[{ label: "Insights" }]}
        eyebrow="Stratum Publications & Research"
        title="Insights, Blogs, Research Briefs & Reports"
        description="Everything published by the Stratum research team in one organized hub—read full essays, scan concise research briefs, test sample polls, or commission a custom report."
        actions={
          <>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Read Editorial Blogs</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/research-briefs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Research Briefs</span>
            </Link>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <span>Reports</span>
            </Link>
          </>
        }
      />

      {/* Four Clear Publication Streams */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Explore by Format
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Four Ways to Engage With Our Research
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSIGHT_STREAMS.map((stream) => {
              const Icon = stream.icon;
              return (
                <div
                  key={stream.title}
                  className={`bg-card border border-border border-t-[3px] ${stream.accent} p-7 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${stream.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {stream.index}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{stream.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {stream.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={stream.ctaHref}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#004B87] hover:text-[#002B49] dark:text-sky-300 transition-colors"
                    >
                      <span>{stream.ctaLabel}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Editorial Essays Preview */}
      <section className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                Recent Publications
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Latest Editorial Essays
              </h2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline shrink-0"
            >
              <span>View All Blogs</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className="bg-background border border-border hover:border-[#004B87] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="relative aspect-[16/10] w-full block bg-[#002B49] border-b border-border overflow-hidden"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </Link>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#004B87]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                        <Clock className="size-3" />
                        {post.readMinutes} min
                      </span>
                    </div>
                    <Link href={`/blogs/${post.slug}`} className="block">
                      <h3 className="editorial-serif text-xl font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{post.date}</span>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#004B87] hover:underline"
                  >
                    <span>Read Full Essay</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Custom Market Research
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Commission a Study Tailored to Your Organization
            </h2>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              Need proprietary primary data or a detailed brief on your target sector? Connect directly with our team in Nairobi, Kenya.
            </p>
          </div>
          <Link
            href="/contact?cta=COMMISSION_RESEARCH"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors shrink-0"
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
