import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ArrowRight, ShieldCheck, Users2, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "About Stratum — Based in Nairobi. Built for Local Research. | Stratum Research Ltd",
  description:
    "Stratum Research Ltd helps businesses, investors and institutions understand African markets and act on reliable local evidence.",
};

const TEAM_SLOTS = [
  {
    role: "Strategy & partnerships",
    status: "Leadership Desk",
    summary:
      "Leads client scoping, commercial opportunity framing, and business intermediation mandates across East Africa and emerging markets.",
  },
  {
    role: "Research & delivery",
    status: "Research Practice",
    summary:
      "Oversees questionnaire design, primary fieldwork supervision, qualitative moderation, and decision-memo synthesis.",
  },
  {
    role: "Regional partnerships",
    status: "Market Access Desk",
    summary:
      "Supports distributor mapping, partner screening, and local market-entry coordination tailored to each client brief.",
  },
];

const CORE_VALUES = [
  {
    title: "Integrity",
    icon: ShieldCheck,
    description:
      "Honest reporting, explicit assumptions and consistency across every stage of research and partner screening.",
  },
  {
    title: "Client Centered Approach",
    icon: Users2,
    description:
      "Every brief is shaped around the client's real decision, market gap and commercial priorities—not recycled templates.",
  },
  {
    title: "Rapid Adaptation",
    icon: Zap,
    description:
      "Continuously refining our research tools and analytical workflows as local consumer habits and markets evolve.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-nairobi-skyline.jpg"
        breadcrumbs={[{ label: "About Stratum" }]}
        eyebrow="About Stratum"
        title="Based in Nairobi. Built for local research."
        description="We help businesses, investors and institutions understand African markets and act on reliable local evidence."
      />

      {/* 1. Why Stratum Exists + Clear Identity (Exact PDF Page 7 + Positioning) */}
      <section className="py-16 sm:py-22 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="p-8 sm:p-10 border border-border border-l-4 border-l-[#167D3C] bg-[#F4F7FA] dark:bg-card space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#061E34] dark:text-white">
              Why Stratum exists
            </h2>
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-4xl">
              Decisions about a new market need more than broad regional averages. We help clients understand what is happening on the ground and identify what they need to verify before they act.
            </p>
            <p className="text-[15px] text-muted-foreground leading-relaxed max-w-4xl">
              Stratum Research Ltd combines market intelligence, strategic research and business intermediation—giving organisations a distinct partner that goes beyond static research decks while staying grounded in real local fieldwork.
            </p>
          </div>

          {/* Meet the Team (PDF Page 7 — Ready for Approved Names/Headshots/Bios) */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#061E34] dark:text-white tracking-tight">
                Meet the team
              </h2>
              <p className="text-sm text-muted-foreground">
                Our Nairobi-based team coordinates research design, local fieldwork and partner screening directly with clients.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_SLOTS.map((member) => (
                <div
                  key={member.role}
                  className="p-7 border border-border border-t-[3px] border-t-[#061E34] bg-card space-y-3"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#167D3C] block">
                    {member.status}
                  </span>
                  <h3 className="text-xl font-bold text-[#061E34] dark:text-white">
                    {member.role}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.summary}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground pt-2 border-t border-border">
              <strong className="text-foreground">Field coverage:</strong> Based in Nairobi, Kenya. Wider African and emerging-market coverage is agreed as part of each project brief.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision & Core Values (Concise, Clean) */}
      <section className="py-16 sm:py-20 bg-[#F4F7FA] dark:bg-card/40 border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 sm:p-8 bg-[#061E34] text-white space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
                Our Mission
              </span>
              <p className="editorial-serif text-lg sm:text-xl leading-relaxed text-slate-100">
                &ldquo;We are bridging investment gaps for high-impact entrepreneurs through real time insights, market intelligence and cross-continental investment intermediation.&rdquo;
              </p>
            </div>

            <div className="p-7 sm:p-8 bg-background border border-border border-t-[3px] border-t-[#167D3C] space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                Our Vision
              </span>
              <p className="editorial-serif text-lg sm:text-xl leading-relaxed text-foreground">
                &ldquo;Our vision is to be a global centre of excellence that empowers brands to build systems that solve high-value problems through data-driven insights and market trend analysis.&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="p-6 border border-border bg-background space-y-3">
                  <Icon className="size-5 text-[#004B87]" />
                  <h3 className="text-base font-bold text-[#061E34] dark:text-white">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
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
            Talk with the Nairobi team.
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>Explore Careers</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
