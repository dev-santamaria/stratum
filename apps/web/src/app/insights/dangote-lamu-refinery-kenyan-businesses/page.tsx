import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { BlogShareBar } from "@/components/blogs/blog-share-bar";
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Dangote’s Lamu Refinery: What Kenyan Businesses Can Test | Stratum Research",
  description:
    "Stratum Research examines the Lamu refinery’s confirmed milestones and what Kenyan suppliers, logistics firms and manufacturers should verify before investing.",
};

export default function DangoteLamuRefineryArticlePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      {/* Clean Typographic Midnight Navy Masthead — No unapproved cover image */}
      <header className="bg-[#061E34] text-white border-b-4 border-[#167D3C] py-14 sm:py-20">
        <div className="institutional-container max-w-4xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Stratum Research Ltd
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <Link href="/insights" className="hover:text-white transition-colors">
              Insights
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <span className="text-emerald-300 font-semibold">Market Intelligence</span>
          </nav>

          <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-[#22C55E]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              Market Intelligence
            </span>
          </div>

          <h1 className="editorial-serif text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.1] text-white">
            What Dangote’s Lamu refinery could mean for Kenyan businesses
          </h1>

          <p className="text-sm sm:text-base text-slate-200 italic pt-1">
            Stratum Research Ltd. | Market Intelligence | 7 December 2026
          </p>
        </div>
      </header>

      {/* Main Article Body (Verbatim Copy & Original Citations) */}
      <main className="flex-1 py-14 sm:py-20 bg-background border-b border-border">
        <article className="institutional-container max-w-4xl space-y-10">
          {/* Opening Lead Paragraph */}
          <p className="editorial-serif text-lg sm:text-[19px] leading-[1.78] text-foreground">
            A refinery can create demand long before it produces its first litre of fuel. Contractors need materials and services, equipment has to move from ship to site, and manufacturers can start testing what locally supplied inputs might do for their costs. But those opportunities arise at different stages. For Kenyan businesses looking at Dangote’s Lamu project, the useful question is not how big the refinery might be. It is{" "}
            <strong className="font-semibold text-[#061E34] dark:text-white">
              what demand can be verified before committing money
            </strong>
            .
          </p>

          {/* Section 1: What has actually moved forward? */}
          <section className="pt-8 border-t border-border space-y-4">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#061E34] dark:text-white tracking-tight leading-snug">
              What has actually moved forward?
            </h2>
            <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.8] text-foreground/95">
              The project broke ground in Lamu County on 30 September 2026. Kenya’s Ministry of Investments, Trade and Industry describes it as an estimated{" "}
              <strong>US$16 billion</strong> investment designed to process up to{" "}
              <strong>700,000 barrels of crude oil a day</strong>. Engineers India Limited also announced a signed contract for project management and for managing engineering, procurement and construction. These are concrete milestones. The cost and capacity are still announced project figures, and the engineering contract does not establish that all financing, land access or approvals for each phase are in place.{" "}
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-sm">
                <a
                  href="https://www.miti.go.ke/sites/default/files/2026-10/MITI%20OPEN-01.._0.pdf#page=7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
                >
                  <span>Trade Ministry project note</span>
                  <ExternalLink className="size-3.5" />
                </a>
                <span aria-hidden="true" className="text-muted-foreground">&middot;</span>
                <a
                  href="https://www.engineersindia.com/Media/Details/1324"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
                >
                  <span>Engineers India announcement</span>
                  <ExternalLink className="size-3.5" />
                </a>
              </span>
            </p>
          </section>

          {/* Section 2: Three opportunities worth testing */}
          <section className="pt-8 border-t border-border space-y-8">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#061E34] dark:text-white tracking-tight leading-snug">
              Three opportunities worth testing
            </h2>

            {/* Opportunity 1 */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#061E34] dark:text-white leading-snug">
                1. Construction supply: qualify before expanding capacity
              </h3>
              <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.8] text-foreground/95">
                Civil works are a practical starting point for suppliers of aggregates, ready-mix concrete and related services. For a ready-mix supplier, the question is whether it can deliver the specified concrete at the required rate, pass site testing and carry the cost of delivery until it gets paid. That is more useful than trying to estimate a share of the entire refinery budget.
              </p>
              <div className="p-5 border border-border border-l-4 border-l-[#167D3C] bg-[#F4F7FA] dark:bg-card">
                <p className="text-[15px] sm:text-base leading-relaxed text-foreground">
                  <strong className="text-[#061E34] dark:text-white">What would justify spending:</strong>{" "}
                  A verified request for quotation that identifies the buying contractor, specifications, estimated volumes, delivery schedule and payment terms. A supplier can prepare its credentials and model its delivered cost now. Buying additional plant or equipment should depend on a contract or another credible commitment, not the project announcement.
                </p>
              </div>
            </div>

            {/* Opportunity 2 */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xl font-bold text-[#061E34] dark:text-white leading-snug">
                2. Logistics: start with cargo, not land
              </h3>
              <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.8] text-foreground/95">
                A logistics firm could explore port-to-site movement of heavy equipment, temporary storage or scheduled deliveries for contractors. The first step is to price a specific job: what is moving, how often, along which route, and who pays for delays, rehandling or storage. A warehouse built for an assumed flow of project cargo is a different proposition from a transport service priced against a known shipment.
              </p>
              <div className="p-5 border border-border border-l-4 border-l-[#167D3C] bg-[#F4F7FA] dark:bg-card">
                <p className="text-[15px] sm:text-base leading-relaxed text-foreground">
                  <strong className="text-[#061E34] dark:text-white">What would justify spending:</strong>{" "}
                  A verified shipment or contractor delivery schedule, cargo dimensions, confirmed terminal and site access, and a customer prepared to contract for the work. Test the cost of one route before leasing a yard or adding vehicles. Separate temporary construction cargo from any long-term business that would depend on the refinery operating.
                </p>
              </div>
            </div>

            {/* Opportunity 3 */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xl font-bold text-[#061E34] dark:text-white leading-snug">
                3. Downstream manufacturing: test the input, not the headline
              </h3>
              <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.8] text-foreground/95">
                The Trade Ministry expects the wider complex to support petrochemicals and downstream industries such as packaging. For a Kenyan plastics converter, the opportunity would depend on whether the project can supply a resin grade that works on its production line at a competitive delivered price. A plant announced in Lamu does not by itself mean a factory elsewhere in Kenya will get the right material more cheaply.{" "}
                <a
                  href="https://www.miti.go.ke/sites/default/files/2026-10/MITI%20OPEN-01.._0.pdf#page=7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
                >
                  <span>Trade Ministry project note</span>
                  <ExternalLink className="size-3.5" />
                </a>
              </p>
              <div className="p-5 border border-border border-l-4 border-l-[#167D3C] bg-[#F4F7FA] dark:bg-card">
                <p className="text-[15px] sm:text-base leading-relaxed text-foreground">
                  <strong className="text-[#061E34] dark:text-white">What would justify spending:</strong>{" "}
                  A product-grade schedule, trial samples or a specification sheet, indicative volumes and terms for supply. Compare them with the current import alternative on delivered cost, quality, lead time and working capital. That comparison should come before buying a new production line or building a factory around a promised input.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: What could change the economics? */}
          <section className="pt-8 border-t border-border space-y-5">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#061E34] dark:text-white tracking-tight leading-snug">
              What could change the economics?
            </h2>

            <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.8] text-foreground/95">
              Crude supply is one of the biggest variables. Kenya’s Parliamentary Budget Office says the proposed Lokichar–Lamu pipeline would need additional oil backed by long-term commitments, and cautions against counting the Lamu refinery as an assured customer. Land access, community concerns and the approvals applicable to individual work packages also matter to the schedule. Businesses should check the documents for the phase they expect to serve, not assume one announcement settles the whole project.{" "}
              <a
                href="https://www.parliament.go.ke/sites/default/files/2026-11/Budget_Options_Final_Copy.pdf#page=40"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
              >
                <span>Parliamentary Budget Office, paragraphs 101–105</span>
                <ExternalLink className="size-3.5" />
              </a>
            </p>

            <p className="editorial-serif text-[17px] sm:text-[18px] leading-[1.8] text-foreground/95">
              There is also a distinction for readers following the capital markets. Kenya’s Capital Markets Authority said the depositary receipts tied to Dangote’s Nigerian refinery were{" "}
              <strong>not</strong> an offer of shares in the Lamu project. They are not a shortcut to assessing the Kenyan project’s financing or ownership.{" "}
              <a
                href="https://www.cma.or.ke/cma-approves-participation-by-kenyan-investors-in-the-dangote-petroleum-refinery-petrochemicals-initial-public-offering-ipo-through-a-global-depository-receipt/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#167D3C] underline underline-offset-4 hover:text-[#061E34]"
              >
                <span>CMA notice</span>
                <ExternalLink className="size-3.5" />
              </a>
            </p>

            {/* Stratum's View */}
            <div className="p-6 sm:p-7 border border-[#061E34]/20 bg-[#061E34] text-white space-y-2">
              <p className="text-base sm:text-[17px] leading-relaxed">
                <strong className="text-emerald-300">Stratum’s view:</strong> Prepare early, commit capital in stages. A supplier can qualify now. A transporter can price a route now. A manufacturer can benchmark its existing inputs now. The larger commitments should follow when the customer, specifications, timing and commercial terms can be verified.
              </p>
            </div>
          </section>

          {/* Highlighted Feasibility CTA Box */}
          <div className="p-6 sm:p-8 border border-[#167D3C]/30 bg-[#E8F2EC] dark:bg-[#0E2B22] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-base sm:text-lg font-bold text-[#061E34] dark:text-white">
                Assessing a supply, logistics or manufacturing opportunity linked to Lamu?
              </p>
              <a
                href="mailto:info@stratumresearchltd.com"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#155947] dark:text-emerald-300 hover:underline"
              >
                <Mail className="size-4" />
                <span>info@stratumresearchltd.com</span>
              </a>
            </div>

            <Link
              href="/contact?cta=DISCUSS_MARKET_ENTRY&service=05_MARKET_ACCESS&topic=Dangote%20Lamu%20Refinery%20Feasibility%20Study"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors shrink-0"
            >
              <span>Discuss a feasibility study with Stratum Research</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <BlogShareBar title="What Dangote’s Lamu refinery could mean for Kenyan businesses" />

          <div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:underline"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Insights</span>
            </Link>
          </div>
        </article>
      </main>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
