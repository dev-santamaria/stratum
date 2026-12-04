import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ArrowRight, CheckCircle2, ClipboardCheck, FileSearch, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "How We Work — From First Question to Next Step | Stratum Research Ltd",
  description:
    "A clear four-step research process shaped around the evidence your decision needs—with transparent client checkpoints, sources, assumptions and limitations.",
};

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Frame the decision",
    description:
      "Agree on the decision, geography and what the study needs to establish.",
  },
  {
    number: "02",
    title: "Gather the evidence",
    description:
      "Review relevant sources and commission fieldwork where it's needed.",
  },
  {
    number: "03",
    title: "Verify and analyse",
    description:
      "Check data quality and make assumptions and limitations explicit.",
  },
  {
    number: "04",
    title: "Recommend and plan",
    description:
      "Deliver the findings, what they mean for the decision, and what to verify next.",
  },
];

const QUALITY_DETAILS = [
  {
    icon: FileSearch,
    title: "Clear distinction of sources",
    description:
      "We separate desk research, primary field observations, and analytical interpretation so your team can trace where every conclusion comes from.",
  },
  {
    icon: ClipboardCheck,
    title: "Fieldwork & verification checks",
    description:
      "Where primary fieldwork is commissioned, we agree on sampling boundaries, location verification, and supervisor back-checks up front.",
  },
  {
    icon: ShieldCheck,
    title: "Qualified scope & timelines",
    description:
      "Sample size, margin of error, geographic coverage and turnaround are stated only where the agreed study design genuinely supports them.",
  },
];

export default function HowWeWorkPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-market-produce.jpg"
        breadcrumbs={[{ label: "How We Work" }]}
        eyebrow="How We Work"
        title="From first question to next step."
        description="A clear research process, shaped around the evidence your decision needs."
      />

      {/* Primary 4-Step Overview + Client Checkpoints (Exact PDF Page 5 Pattern) */}
      <section className="py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 4 Clear Steps (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="p-6 sm:p-7 border border-border bg-card flex items-start gap-5 hover:border-[#004B87] transition-colors"
                >
                  <div className="px-3 py-2 bg-[#E5EDF5] dark:bg-muted text-[#167D3C] dark:text-emerald-300 font-mono text-sm font-bold shrink-0">
                    {step.number}
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold text-[#061E34] dark:text-white">
                      {step.title}
                    </h2>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Client Checkpoints Sidebar (5 cols) */}
            <aside className="lg:col-span-5 border border-border border-t-[3px] border-t-[#167D3C] bg-[#F4F7FA] dark:bg-card p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                  Client Checkpoints
                </span>
                <h2 className="text-2xl font-bold text-[#061E34] dark:text-white leading-snug">
                  Agree the scope before fieldwork.
                </h2>
              </div>

              <div className="space-y-4 text-[15px] text-foreground/90 leading-relaxed">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
                  <p>Agree on the exact research questions, target geography and deliverables before work starts.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
                  <p>Review the emerging findings and gaps before the final recommendation.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
                  <p>Receive a clear record of sources, assumptions and limitations.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004B87] hover:underline"
                >
                  <span>See a sample brief structure</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Secondary Detail Band Below Overview */}
      <section className="py-14 sm:py-18 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#004B87]">
              Methodological Discipline
            </span>
            <h2 className="text-2xl font-bold text-[#061E34] dark:text-white tracking-tight">
              How We Keep Evidence Reliable
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_DETAILS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 border border-border bg-background space-y-3">
                  <Icon className="size-5 text-[#004B87]" />
                  <h3 className="text-base font-bold text-[#061E34] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="py-14 sm:py-16 bg-[#061E34] text-white border-b border-[#123A5D]">
        <div className="institutional-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ready to discuss your study?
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
