import React from "react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { Handshake, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Terms of Service — Stratum Research Ltd",
  description:
    "Terms of Service governing research engagements, Stratum Digital marketplace access, and business intermediation with Stratum Research Ltd.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="paper"
        editorialSerif
        breadcrumbs={[{ label: "Legal & Governance" }, { label: "Terms of Service" }]}
        eyebrow="Commercial Master Terms"
        title="Terms of Service & Engagement"
        description="Governs website usage, commissioned market research, Stratum Digital marketplace access, and advisory engagements with Stratum Research Ltd."
      />

      <main className="flex-1 py-14 sm:py-20 border-b border-border">
        <div className="institutional-container">
          <div className="max-w-4xl space-y-10 text-[15px] leading-relaxed text-muted-foreground">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
              <p>
                These Terms of Service (&quot;Terms&quot;) constitute a binding agreement between Stratum Research Ltd (&quot;Stratum&quot;, &quot;we&quot;, &quot;us&quot;) and any individual or organization (&quot;Client&quot;, &quot;you&quot;) accessing our website, polls, marketplace, research deliverables, or advisory services. Where a bilateral Master Services Agreement (MSA) or Statement of Work (SOW) is executed, the signed SOW takes precedence for that engagement.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">2. Scope of Services</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-foreground">Market Research &amp; Polling:</strong> Primary quantitative surveys, qualitative interviews, retail audits, and opinion polling scoped per client mandate.</li>
                <li><strong className="text-foreground">Intelligence &amp; Advisory:</strong> Competitor benchmarking, market-entry roadmaps, and applied analytics deliverables.</li>
                <li><strong className="text-foreground">Business Intermediation &amp; Stratum Digital:</strong> Vetted partner introductions, counterparty due diligence, and digital marketplace access.</li>
              </ul>
            </section>

            <section className="p-7 border border-border border-t-[3px] border-t-[#167D3C] bg-[#F4F7FA] dark:bg-card space-y-3">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Handshake className="size-5 text-[#167D3C]" />
                <span>3. Deal Room Confidentiality &amp; Non-Circumvention</span>
              </h2>
              <p className="text-sm">
                For formal business intermediation and Deal Room introductions executed under a bilateral engagement agreement:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm text-foreground/90">
                <li><strong>Non-Circumvention:</strong> Counterparty introductions facilitated by Stratum are governed by mutual non-circumvention covenants specified in the applicable Statement of Work.</li>
                <li><strong>Commercial Fees:</strong> Retainer, licensing, and intermediation fee structures are documented explicitly in writing prior to engagement commencement.</li>
                <li><strong>Anti-Corruption:</strong> Both parties commit to strict compliance with applicable anti-bribery and anti-corruption statutes.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">4. Intellectual Property Rights</h2>
              <p>
                Stratum retains ownership of its pre-existing software platforms, methodological frameworks, and general research tooling. Upon full payment for a custom commissioned study, the Client receives exclusive ownership or agreed license rights to the bespoke deliverables produced for that engagement, while syndicated reports remain licensed for internal organizational use only.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">5. Professional Disclaimer</h2>
              <div className="p-5 border border-amber-500/40 bg-amber-500/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.1em] text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="size-4 shrink-0" />
                  <span>No Legal, Tax, or Securities Advice</span>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  Stratum research reports, polls, and market briefs provide empirical market intelligence and commercial analysis. They do not constitute regulated investment advice, securities underwriting, legal counsel, or tax advice. Clients remain responsible for independent legal, financial, and technical due diligence.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">6. Governing Law</h2>
              <p>
                Unless otherwise agreed in a signed bilateral contract, these Terms are governed by the laws of the Republic of Kenya, with disputes resolved through good-faith executive negotiation and, where necessary, arbitration in Nairobi or a mutually agreed international venue.
              </p>
            </section>

            <section className="p-7 border border-border bg-[#F4F7FA] dark:bg-card space-y-2">
              <h2 className="text-lg font-semibold text-foreground">Legal &amp; Contract Administration</h2>
              <p className="text-sm">
                For custom Statements of Work, bilateral NDAs, or licensing inquiries:
              </p>
              <div className="font-mono text-xs text-foreground bg-background p-4 border border-border">
                Email: <a href="mailto:info@stratumresearchltd.com" className="text-[#004B87] hover:underline">info@stratumresearchltd.com</a> &middot; Stratum Research Ltd, Nairobi, Kenya
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
