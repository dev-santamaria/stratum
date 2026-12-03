import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { BlogShareBar } from "@/components/blogs/blog-share-bar";
import { BLOG_POSTS, getBlogByIdOrSlug } from "@/lib/blogs-data";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ChevronRight,
  Tag,
} from "lucide-react";

interface BlogDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.flatMap((post) => [{ id: post.slug }, { id: post.id }]);
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = getBlogByIdOrSlug(id);
  if (!post) {
    return { title: "Essay Not Found — Stratum Research Ltd" };
  }
  return {
    title: `${post.title} — Stratum Research Ltd`,
    description: post.summary,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { id } = await params;
  const post = getBlogByIdOrSlug(id);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      {/* Editorial Article Header */}
      <header className="bg-[#002B49] text-white border-b border-[#12466E] py-14 sm:py-20">
        <div className="institutional-container max-w-5xl space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <Link href="/blogs" className="hover:text-white transition-colors">
              Editorial Blogs
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <span className="text-white font-mono">{post.code}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-2.5 py-1 bg-[#167D3C] text-white font-semibold uppercase tracking-[0.1em]">
              {post.category}
            </span>
            <span className="font-mono text-sky-200">{post.corridor}</span>
          </div>

          <h1 className="editorial-serif text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.15] text-white">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            {post.subtitle}
          </p>

          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
            <div>
              <span className="font-semibold text-white">{post.author}</span>
              <span className="text-slate-400"> &middot; {post.authorRole}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
              <Calendar className="size-3.5 text-sky-200" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
              <Clock className="size-3.5 text-sky-200" />
              {post.readMinutes} min read
            </span>
          </div>
        </div>
      </header>

      {/* Lead Image */}
      <section className="bg-[#F4F7FA] dark:bg-card/40 border-b border-border py-8">
        <div className="institutional-container max-w-5xl">
          <div className="relative aspect-[21/9] w-full bg-[#002B49] border border-border overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </div>
      </section>

      {/* Main Long-Form Reading Canvas */}
      <main className="py-14 sm:py-20 bg-background border-b border-border flex-1">
        <div className="institutional-container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Article Body (8 cols) */}
            <article className="lg:col-span-8 space-y-10">
              {/* Executive Key Takeaway */}
              <div className="p-6 sm:p-7 border border-border border-l-4 border-l-[#167D3C] bg-[#F4F7FA] dark:bg-card space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C] block">
                  Key Analytical Takeaway
                </span>
                <p className="editorial-serif text-lg sm:text-[19px] text-foreground leading-relaxed">
                  {post.keyTakeaway}
                </p>
              </div>

              {/* Lead Summary */}
              <p className="editorial-serif text-lg sm:text-[19px] text-foreground/95 leading-[1.75]">
                {post.summary}
              </p>

              {/* Sections */}
              <div className="space-y-9">
                {post.sections.map((section) => (
                  <section key={section.heading} className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className="editorial-serif text-[17px] sm:text-[18px] text-foreground/90 leading-[1.8]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* Tags */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <Tag className="size-4 text-muted-foreground mr-1" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-[#F4F7FA] dark:bg-muted border border-border text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <BlogShareBar title={post.title} />

              <div className="pt-2">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:text-[#002B49]"
                >
                  <ArrowLeft className="size-4" />
                  <span>Back to All Editorial Blogs</span>
                </Link>
              </div>
            </article>

            {/* Right Reading Rail (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {/* Commission CTA Card */}
              <div className="bg-[#002B49] text-white p-6 space-y-4 border border-[#0E3F63]">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200 block">
                  Commission Related Research
                </span>
                <h3 className="text-lg font-semibold leading-snug">
                  Need primary data on this topic for your business?
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Our team in Nairobi designs custom studies, retail audits, and consumer surveys tailored to your decision goals.
                </p>
                <Link
                  href={`/contact?cta=COMMISSION_RESEARCH&topic=${encodeURIComponent(post.title)}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
                >
                  <span>Discuss a Study</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              {/* Related Essays */}
              <div className="border border-border bg-card p-6 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87] border-b border-border pb-3">
                  More From Stratum Blogs
                </h3>
                <div className="divide-y divide-border">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/blogs/${rel.slug}`}
                      className="block py-3.5 first:pt-0 last:pb-0 group space-y-1"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#167D3C]">
                        {rel.category}
                      </span>
                      <div className="editorial-serif text-base font-semibold text-foreground group-hover:text-[#004B87] leading-snug transition-colors">
                        {rel.title}
                      </div>
                      <span className="text-xs text-muted-foreground block">
                        {rel.date} &middot; {rel.readMinutes} min read
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
