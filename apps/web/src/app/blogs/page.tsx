"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { BLOG_POSTS } from "@/lib/blogs-data";
import {
  ArrowRight,
  Calendar,
  Clock,
  LayoutGrid,
  List,
  Table2,
  Mail,
  Search,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type ViewOrientation = "grid" | "list" | "archive";
type SortOption = "newest" | "shortest" | "longest";

const CATEGORIES = [
  { id: "ALL", label: "All Topics" },
  { id: "RETAIL", label: "Retail & FMCG" },
  { id: "TRADE", label: "Bilateral Trade" },
  { id: "HEALTHCARE", label: "Healthcare" },
  { id: "SUSTAINABILITY", label: "Sustainability" },
  { id: "SENSORY", label: "Sensory & Consumer" },
  { id: "ENTERPRISE", label: "Enterprise & AI" },
];

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<ViewOrientation>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [subscribedSuccess, setSubscribedSuccess] = useState<boolean>(false);

  const featuredPost = BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "ALL" || post.categoryFilter === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (sortBy === "shortest") {
      return [...list].sort((a, b) => a.readMinutes - b.readMinutes);
    }
    if (sortBy === "longest") {
      return [...list].sort((a, b) => b.readMinutes - a.readMinutes);
    }
    return [...list].sort((a, b) => b.publishedIso.localeCompare(a.publishedIso));
  }, [selectedCategory, searchQuery, sortBy]);

  const itemsPerPage = viewMode === "archive" ? 12 : 6;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim().length > 3) {
      setSubscribedSuccess(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        backgroundImage="/images/landing-kiosk.jpg"
        eyebrow="Stratum Editorial Desk • Nairobi, Kenya"
        title="Editorial Blogs & Field Perspectives"
        description="Long-form essays, market commentary, and practical perspectives on consumer behavior, traditional retail, sourcing, and enterprise strategy across East Africa."
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: "Editorial Blogs" },
        ]}
        editorialSerif
        actions={
          <>
            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
            >
              <span>Read Featured Essay</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/research-briefs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Explore Research Briefs</span>
            </Link>
          </>
        }
      />

      {/* Featured Lead Essay */}
      <section className="py-14 lg:py-20 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Featured Lead Essay
            </span>
            <span className="font-mono text-muted-foreground">{featuredPost.code}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-background overflow-hidden">
            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="lg:col-span-5 relative min-h-[260px] lg:min-h-[360px] bg-[#002B49] block overflow-hidden group"
            >
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </Link>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#167D3C]">
                    {featuredPost.category}
                  </span>
                  <span>&middot;</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" />
                    {featuredPost.date}
                  </span>
                  <span>&middot;</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" />
                    {featuredPost.readMinutes} min read
                  </span>
                </div>

                <Link href={`/blogs/${featuredPost.slug}`} className="block group">
                  <h2 className="editorial-serif text-2xl sm:text-3xl font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors">
                    {featuredPost.title}
                  </h2>
                </Link>

                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {featuredPost.summary}
                </p>

                <div className="border-l-2 border-[#167D3C] pl-4 py-1 text-sm text-foreground/90 bg-[#F4F7FA]/70 dark:bg-muted/30">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#167D3C] block mb-0.5">
                    Key Takeaway
                  </span>
                  {featuredPost.keyTakeaway}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground block">{featuredPost.author}</span>
                  <span>{featuredPost.authorRole}</span>
                </div>

                <Link
                  href={`/blogs/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                >
                  <span>Read Full Essay</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scalable Blog Library with Multi-Orientation Switcher */}
      <section className="py-16 lg:py-24 bg-background border-b border-border flex-1">
        <div className="institutional-container space-y-8">
          {/* Library Toolbar */}
          <div className="space-y-4 border-b border-border pb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                  Editorial Archive
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                  All Published Essays ({filteredPosts.length})
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 sm:flex-initial">
                  <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search essays or tags..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="pl-9 pr-4 py-2 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] w-full sm:w-60"
                  />
                </div>

                {/* Sort */}
                <select
                  aria-label="Sort articles"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="shortest">Shortest Read</option>
                  <option value="longest">Longest Read</option>
                </select>

                {/* Orientation Switcher: Grid | List | Archive Table */}
                <div
                  role="group"
                  aria-label="Display orientation"
                  className="inline-flex border border-border bg-background rounded-[2px] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("grid");
                      setCurrentPage(1);
                    }}
                    title="Grid Cards View"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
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
                    onClick={() => {
                      setViewMode("list");
                      setCurrentPage(1);
                    }}
                    title="Horizontal List View"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border-l border-border transition-colors cursor-pointer ${
                      viewMode === "list"
                        ? "bg-[#002B49] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <List className="size-3.5" />
                    <span className="hidden sm:inline">List</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("archive");
                      setCurrentPage(1);
                    }}
                    title="Compact Archive View"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border-l border-border transition-colors cursor-pointer ${
                      viewMode === "archive"
                        ? "bg-[#002B49] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Table2 className="size-3.5" />
                    <span className="hidden sm:inline">Archive</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 py-1.5 rounded-[2px] text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-[#002B49] text-white border-[#002B49]"
                      : "bg-background text-foreground border-border hover:border-[#004B87]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Empty State */}
          {paginatedPosts.length === 0 ? (
            <div className="p-12 border border-border bg-[#F4F7FA] dark:bg-card text-center space-y-3 max-w-lg mx-auto">
              <h3 className="text-lg font-semibold text-foreground">No essays match your search</h3>
              <p className="text-sm text-muted-foreground">
                Try clearing your search keyword or switching back to all topics.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("ALL");
                }}
                className="px-5 py-2.5 rounded-[2px] bg-[#002B49] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* ORIENTATION 1: GRID CARDS */}
              {viewMode === "grid" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedPosts.map((post) => (
                    <article
                      key={post.id}
                      className="border border-border bg-card flex flex-col justify-between hover:border-[#004B87] transition-colors group"
                    >
                      <div>
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="relative aspect-[16/10] w-full block bg-[#002B49] overflow-hidden border-b border-border"
                        >
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </Link>
                        <div className="p-6 space-y-3">
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span className="font-semibold uppercase tracking-[0.1em] text-[#004B87]">
                              {post.category}
                            </span>
                            <span className="font-mono text-[11px]">{post.readMinutes} min</span>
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
                          className="inline-flex items-center gap-1.5 font-semibold text-[#004B87] hover:text-[#002B49]"
                        >
                          <span>Read Essay</span>
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* ORIENTATION 2: HORIZONTAL LIST CARDS */}
              {viewMode === "list" && (
                <div className="space-y-5">
                  {paginatedPosts.map((post) => (
                    <article
                      key={post.id}
                      className="border border-border bg-card hover:border-[#004B87] transition-colors grid grid-cols-1 md:grid-cols-12 overflow-hidden group"
                    >
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="md:col-span-4 lg:col-span-3 relative min-h-[200px] bg-[#002B49] block overflow-hidden"
                      >
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 25vw"
                        />
                      </Link>
                      <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="font-mono text-[#004B87] font-semibold">{post.code}</span>
                            <span>&middot;</span>
                            <span className="font-semibold uppercase tracking-[0.1em] text-[#167D3C]">
                              {post.category}
                            </span>
                            <span>&middot;</span>
                            <span>{post.date}</span>
                            <span>&middot;</span>
                            <span>{post.readMinutes} min read</span>
                          </div>

                          <Link href={`/blogs/${post.slug}`} className="block">
                            <h3 className="editorial-serif text-xl sm:text-2xl font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors">
                              {post.title}
                            </h3>
                          </Link>

                          <p className="text-[15px] text-muted-foreground leading-relaxed">
                            {post.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[11px] bg-[#F4F7FA] dark:bg-muted text-muted-foreground border border-border"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/blogs/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:text-[#002B49]"
                          >
                            <span>Read Full Essay</span>
                            <ArrowRight className="size-4" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* ORIENTATION 3: COMPACT ARCHIVE TABLE (SCALES TO HUNDREDS OF ARTICLES) */}
              {viewMode === "archive" && (
                <div className="overflow-x-auto border border-border bg-card">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F4F7FA] dark:bg-muted/40 border-b border-border text-xs font-mono uppercase text-muted-foreground">
                      <tr>
                        <th className="py-3.5 px-4">Code</th>
                        <th className="py-3.5 px-4">Title &amp; Topic</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Published</th>
                        <th className="py-3.5 px-4">Read</th>
                        <th className="py-3.5 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {paginatedPosts.map((post) => (
                        <tr key={post.id} className="hover:bg-[#F4F7FA]/60 dark:hover:bg-muted/30 transition-colors">
                          <td className="py-4 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">
                            {post.code}
                          </td>
                          <td className="py-4 px-4">
                            <Link
                              href={`/blogs/${post.slug}`}
                              className="editorial-serif text-base font-semibold text-foreground hover:text-[#004B87] block leading-snug"
                            >
                              {post.title}
                            </Link>
                            <span className="text-xs text-muted-foreground line-clamp-1">
                              {post.subtitle}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-xs font-semibold text-[#004B87] whitespace-nowrap">
                            {post.category}
                          </td>
                          <td className="py-4 px-4 text-xs text-muted-foreground whitespace-nowrap">
                            {post.date}
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">
                            {post.readMinutes} min
                          </td>
                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            <Link
                              href={`/blogs/${post.slug}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#004B87] hover:underline"
                            >
                              <span>Read</span>
                              <ArrowRight className="size-3.5" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="pt-6 border-t border-border flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Page <strong className="text-foreground font-mono">{safePage}</strong> of{" "}
                    <strong className="text-foreground font-mono">{totalPages}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[2px] border border-border bg-background disabled:opacity-40 hover:border-[#004B87] text-xs font-semibold cursor-pointer"
                    >
                      <ChevronLeft className="size-3.5" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[2px] border border-border bg-background disabled:opacity-40 hover:border-[#004B87] text-xs font-semibold cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Editorial Dispatch Subscription Band */}
      <section className="py-16 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Stratum Dispatch
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Receive New Essays &amp; Market Notes Directly
            </h2>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              Occasional publications from our Nairobi research desk—no spam, only original market perspectives.
            </p>
          </div>
          <div className="lg:col-span-5">
            {subscribedSuccess ? (
              <div className="p-4 border border-[#22C55E]/40 bg-[#167D3C]/20 text-emerald-100 text-sm flex items-center gap-2.5">
                <CheckCircle2 className="size-5 text-[#22C55E] shrink-0" />
                <span>You are subscribed to the Stratum Editorial Dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your work email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-[2px] bg-white/10 border border-white/25 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-sky-300"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
