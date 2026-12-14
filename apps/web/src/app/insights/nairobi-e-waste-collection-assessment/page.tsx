import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { BlogShareBar } from "@/components/blogs/blog-share-bar";
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Can Nairobi’s offices and campuses support reliable e-waste collection? | Stratum Research",
  description:
    "A preliminary market assessment of retired institutional IT equipment in Nairobi County.",
};

export default function NairobiEwasteSampleStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      {/* Clean Typographic Midnight Navy Hero (Exact Layout Reference, No Unapproved Image) */}
      <header className="bg-[#061E34] text-white border-b-4 border-[#167D3C] py-14 sm:py-20">
        <div className="institutional-container space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Stratum Research Ltd
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <Link href="/portfolio" className="hover:text-white transition-colors">
              Our Work
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <span className="text-emerald-300 font-semibold">Research Sample</span>
          </nav>

          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-emerald-300">
            Research sample &middot; Preliminary market assessment
          </p>

          <h1 className="editorial-serif text-3xl sm:text-4xl lg:text-[50px] font-bold tracking-tight leading-[1.08] text-white max-w-4xl">
            Can Nairobi’s offices and campuses support reliable e-waste collection?
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 max-w-3xl leading-relaxed">
            A preliminary market assessment of retired institutional IT equipment in Nairobi County.
          </p>

          <p className="text-sm text-slate-300">
            Stratum Research Ltd. &middot; December 2026 &middot; Public-source study
          </p>
        </div>
      </header>

      {/* Two-Column Study Layout Matching Layout Reference */}
      <main className="flex-1 py-14 sm:py-20 bg-background border-b border-border">
        <article className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Study Summary Aside (First on mobile, Right Rail on Desktop) */}
            <aside
              aria-label="Study summary"
              className="lg:col-span-4 lg:order-2 lg:sticky lg:top-28 border border-border border-t-[3px] border-t-[#167D3C] bg-[#E9F2EB] dark:bg-[#0E2820] p-6 sm:p-7 space-y-5"
            >
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#167D3C] dark:text-emerald-300">
                  The Recommendation
                </p>
                <p className="text-2xl font-bold leading-tight text-[#061E34] dark:text-white">
                  Verify supply before piloting.
                </p>
              </div>

              <dl className="divide-y divide-[#C6D7CB] dark:divide-white/15 border-t border-[#C6D7CB] dark:border-white/15 text-sm">
                <div className="py-3 space-y-0.5">
                  <dt className="text-xs font-bold uppercase tracking-wide text-[#265C4A] dark:text-emerald-300">
                    Market
                  </dt>
                  <dd className="text-base font-medium text-[#061E34] dark:text-white">
                    Nairobi County
                  </dd>
                </div>
                <div className="py-3 space-y-0.5">
                  <dt className="text-xs font-bold uppercase tracking-wide text-[#265C4A] dark:text-emerald-300">
                    Scope
                  </dt>
                  <dd className="text-base font-medium text-[#061E34] dark:text-white">
                    Retired IT from offices and campuses
                  </dd>
                </div>
                <div className="py-3 space-y-0.5">
                  <dt className="text-xs font-bold uppercase tracking-wide text-[#265C4A] dark:text-emerald-300">
                    Method
                  </dt>
                  <dd className="text-base font-medium text-[#061E34] dark:text-white">
                    Public-source desk research
                  </dd>
                </div>
              </dl>
            </aside>

            {/* Primary Study Copy (8 cols) */}
            <div className="lg:col-span-8 lg:order-1 space-y-10 min-w-0">
              {/* Lead Intro */}
              <p className="editorial-serif text-lg sm:text-[20px] leading-[1.65] text-foreground">
                Nairobi is worth testing as a market for collecting retired IT equipment from offices and campuses. Public evidence does not yet show that a collector can secure enough equipment, often enough, to operate profitably. Stratum recommends verifying supply with a small group of institutions before committing to a collection pilot or planning a wider rollout.
              </p>

              {/* Section 1: What the evidence shows */}
              <section aria-labelledby="evidence-heading" className="pt-8 border-t border-border space-y-5">
                <h2
                  id="evidence-heading"
                  className="text-2xl sm:text-[28px] font-bold text-[#061E34] dark:text-white tracking-tight leading-snug"
                >
                  What the evidence shows
                </h2>

                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  Kenya’s National Circular Economy Strategy and Implementation Plan 2027–2032 identifies improved e-waste recycling as an expected outcome. That sets a national policy direction, not a measure of what Nairobi institutions can release.{" "}
                  <a
                    href="https://www.environment.go.ke/index.php/kenya-unveils-ksh454-billion-circular-economy-strategy-transform-waste-wealth"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
                  >
                    <span>State Department for Environment: strategy launch</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </p>

                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  The Kenya National Bureau of Statistics provisionally estimated that Kenya generated{" "}
                  <strong>55,956 metric tonnes</strong> of e-waste in 2025, excluding domestically manufactured electronic goods. The estimate covers multiple equipment categories across Kenya. It measures estimated generation, not actual collection or equipment available for pickup in Nairobi.{" "}
                  <a
                    href="https://www.knbs.or.ke/wp-content/uploads/2026/04/2026-Economic-Survey.pdf#page=379"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
                  >
                    <span>KNBS Economic Survey 2026, Table 14.16</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </p>

                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  A collection at AHK’s Nairobi office recorded{" "}
                  <strong>130.7 kg</strong> of mixed e-waste from the office and its staff households. The study does not separate retired office IT equipment from the rest. It documents one workplace collection, not the volume that this office or other Nairobi institutions can supply on a recurring basis.{" "}
                  <a
                    href="https://www.exportinitiative-umweltschutz.de/fileadmin/Publikationen/20250815_Finale_Baseline_Stud_Barrierefrei.pdf#page=54"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
                  >
                    <span>Kenya e-waste baseline study, section 6.4 and Figure 22</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </p>
              </section>

              {/* Section 2: How we assessed the opportunity */}
              <section aria-labelledby="method-heading" className="pt-8 border-t border-border space-y-4">
                <h2
                  id="method-heading"
                  className="text-2xl sm:text-[28px] font-bold text-[#061E34] dark:text-white tracking-tight leading-snug"
                >
                  How we assessed the opportunity
                </h2>
                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  This desk study focused on retired computers, laptops, servers, monitors, printers and networking equipment from corporate offices, public institutions, universities and technical colleges in Nairobi County. The rest of Kenya is an expansion context, not part of the pilot market.
                </p>
                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  We treated estimated generation, documented collections and equipment genuinely available for future pickups as three separate measures. We did not use national estimates, disposal listings or one-off collections to calculate Nairobi’s future supply. The assessment did not include interviews, site visits or primary collection data.
                </p>
              </section>

              {/* Section 3: What a Nairobi pilot should test */}
              <section aria-labelledby="pilot-heading" className="pt-8 border-t border-border space-y-5">
                <h2
                  id="pilot-heading"
                  className="text-2xl sm:text-[28px] font-bold text-[#061E34] dark:text-white tracking-tight leading-snug"
                >
                  What a Nairobi pilot should test
                </h2>

                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  First establish{" "}
                  <strong>who can release retired IT equipment, how much, and when</strong>. Check approved disposal lists and upcoming release dates, and verify whether another operator already has a claim on the assets. Record device counts separately from actual weights.
                </p>

                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  If participating institutions can confirm enough equipment for a small pilot, test three things:
                </p>

                <ol className="space-y-4 pl-6 list-decimal marker:font-bold marker:text-[#167D3C]">
                  <li className="editorial-serif text-[17px] leading-[1.75] text-foreground/95 pl-2">
                    <strong className="font-sans text-base font-bold text-[#061E34] dark:text-white block mb-1">
                      Repeatability
                    </strong>
                    Can the same offices or campuses release equipment on a predictable schedule, or are the pickups mostly one-off clearances?
                  </li>
                  <li className="editorial-serif text-[17px] leading-[1.75] text-foreground/95 pl-2">
                    <strong className="font-sans text-base font-bold text-[#061E34] dark:text-white block mb-1">
                      Economics
                    </strong>
                    For the same pickups, compare collection, secure handling and downstream costs with the revenue actually earned. Use Kenyan shillings per kilogram collected, including equipment with no resale value.
                  </li>
                  <li className="editorial-serif text-[17px] leading-[1.75] text-foreground/95 pl-2">
                    <strong className="font-sans text-base font-bold text-[#061E34] dark:text-white block mb-1">
                      Traceability
                    </strong>
                    Can each batch be matched to the institution’s release record, a collection manifest, a measured weight and a downstream receipt?
                  </li>
                </ol>

                <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.78] text-foreground/95">
                  The case for expanding elsewhere in Kenya should rest on what Nairobi can demonstrate. Until repeat supply, costs and downstream handling are verified, this is an opportunity to investigate, not a proven collection business.
                </p>
              </section>

              <BlogShareBar title="Can Nairobi’s offices and campuses support reliable e-waste collection?" />

              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:underline"
                >
                  <ArrowLeft className="size-4" />
                  <span>Back to Our Work</span>
                </Link>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:underline"
                >
                  <span>Browse all Insights</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>

      {/* Bottom CTA Band Matching Client Layout Reference */}
      <section className="py-14 sm:py-16 bg-[#E4EFE7] dark:bg-[#0D2720] border-b border-border">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#061E34] dark:text-white tracking-tight">
              Have a market opportunity to assess?
            </h2>
            <a
              href="mailto:info@stratumresearchltd.com"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#125840] dark:text-emerald-300 hover:underline"
            >
              <Mail className="size-4" />
              <span>info@stratumresearchltd.com</span>
            </a>
          </div>
          <Link
            href="/contact?cta=COMMISSION_RESEARCH&service=01_RESEARCH&topic=Market%20Opportunity%20Assessment"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Discuss a Study</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
