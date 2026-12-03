"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Vote,
  BarChart3,
  Globe2,
  Clock,
} from "lucide-react";

interface PublicPoll {
  code: string;
  series: string;
  corridor: "EAST_AFRICA" | "PAN_AFRICA" | "TRADE";
  corridorLabel: string;
  question: string;
  context: string;
  status: "LIVE";
  options: { id: string; label: string }[];
}

const OPEN_POLLS: PublicPoll[] = [
  {
    code: "STR-POL-2026-00001",
    series: "East Africa Consumer & Retail Pulse • Wave 1",
    corridor: "EAST_AFRICA",
    corridorLabel: "East Africa",
    question:
      "Which payment method do you most frequently use for daily neighborhood kiosk or duka purchases under KES 500?",
    context:
      "Tracking everyday cashless transition vs. coin-based transactions across urban and peri-urban neighborhood retail.",
    status: "LIVE",
    options: [
      { id: "mobile-money", label: "Mobile Money (M-Pesa / Airtel Money)" },
      { id: "cash", label: "Physical Cash (Coins & Small Notes)" },
      { id: "tap-qr", label: "Tap-to-Pay / Merchant QR Code" },
      { id: "credit", label: "Merchant Credit / End-of-Month Tab" },
    ],
  },
  {
    code: "STR-POL-2026-00002",
    series: "Circular Economy & Sustainability Pulse • Wave 1",
    corridor: "PAN_AFRICA",
    corridorLabel: "Urban Commercial Hubs",
    question:
      "What single incentive would most motivate your household to drop off old phones and lithium batteries at an authorized recycling point?",
    context:
      "Evaluating behavioral mechanisms for safe urban e-waste diversion and electronics trade-in programs.",
    status: "LIVE",
    options: [
      { id: "voucher", label: "Instant trade-in discount voucher toward replacement hardware" },
      { id: "mobile-cash", label: "Direct mobile-money deposit refund upon drop-off" },
      { id: "proximity", label: "Authorized collection box within walking distance (< 1 km)" },
      { id: "awareness", label: "Clearer guidance on safe disposal locations and health risks" },
    ],
  },
  {
    code: "STR-POL-2026-00003",
    series: "Enterprise & Trade Desk Pulse • Wave 1",
    corridor: "TRADE",
    corridorLabel: "Cross-Border Trade",
    question:
      "For regional importers and distributors, what is the single biggest operational bottleneck when onboarding a new cross-border supplier?",
    context:
      "Informing Stratum's Bilateral Deal Room verification protocols and milestone escrow architecture.",
    status: "LIVE",
    options: [
      { id: "quality", label: "Verifying factory production quality prior to container shipment" },
      { id: "payment", label: "Counterparty trust & secure cross-border escrow settlement" },
      { id: "customs", label: "Regulatory licensing, standards clearance & customs delays" },
      { id: "logistics", label: "Inland cold-chain & last-mile distribution reliability" },
    ],
  },
];

export default function PollsPage() {
  const [corridorFilter, setCorridorFilter] = useState<string>("ALL");
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [submittedPolls, setSubmittedPolls] = useState<Record<string, boolean>>({});

  const visiblePolls = OPEN_POLLS.filter(
    (p) => corridorFilter === "ALL" || p.corridor === corridorFilter
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        backgroundImage="/images/landing-reaction.jpg"
        eyebrow="Stratum Polls • Public Opinion & Consumer Telemetry"
        title="Empirical Public Polling & Recurring Consumer Pulses"
        description="Participate in Stratum's open community pulses or commission statistically weighted national and sector polls across digital and on-the-ground field channels."
        breadcrumbs={[{ label: "Stratum Polls" }]}
        actions={
          <>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH&service=STRATUM_POLLS"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#002B49] hover:bg-slate-100 text-sm font-semibold transition-colors"
            >
              <span>Commission a Polling Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#open-polls"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/35 text-white hover:bg-white/10 text-sm font-medium transition-colors"
            >
              <span>View Open Waves</span>
            </a>
          </>
        }
      />

      {/* Open Polls Directory */}
      <section id="open-polls" className="py-16 lg:py-20 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                Active Open Waves
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
                Open Community Pulses ({visiblePolls.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "ALL", label: "All Topics" },
                { id: "EAST_AFRICA", label: "East Africa Retail" },
                { id: "PAN_AFRICA", label: "Urban Sustainability" },
                { id: "TRADE", label: "Cross-Border Trade" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCorridorFilter(tab.id)}
                  className={`px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                    corridorFilter === tab.id
                      ? "bg-[#002B49] text-white border-[#002B49]"
                      : "bg-card text-foreground border-border hover:border-[#004B87]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {visiblePolls.map((poll) => {
              const selected = selections[poll.code];
              const isDone = Boolean(submittedPolls[poll.code]);

              return (
                <article
                  key={poll.code}
                  className="bg-card border border-border border-t-[3px] border-t-[#004B87] p-7 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-border pb-3.5">
                      <div className="flex items-center gap-2">
                        <Vote className="size-4 text-[#167D3C]" />
                        <span className="font-semibold uppercase tracking-[0.12em] text-[#004B87]">
                          {poll.corridorLabel}
                        </span>
                      </div>
                      <span className="font-mono text-muted-foreground">{poll.code}</span>
                    </div>

                    <p className="text-xs font-medium text-muted-foreground">{poll.series}</p>

                    <h3 className="editorial-serif text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                      {poll.question}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">{poll.context}</p>
                  </div>

                  {!isDone ? (
                    <div className="space-y-2.5 pt-2">
                      {poll.options.map((opt) => {
                        const active = selected === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setSelections((prev) => ({ ...prev, [poll.code]: opt.id }))
                            }
                            className={`w-full text-left px-4 py-3 border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                              active
                                ? "border-[#004B87] bg-[#EEF4F9] text-[#002B49] font-medium"
                                : "border-border bg-background hover:border-[#004B87]/50 text-foreground"
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`size-4 rounded-full border flex items-center justify-center shrink-0 ${
                                active ? "border-[#004B87] bg-[#004B87]" : "border-slate-300"
                              }`}
                            >
                              {active && <span className="size-1.5 rounded-full bg-white" />}
                            </span>
                          </button>
                        );
                      })}

                      <div className="pt-3 flex items-center justify-between">
                        <button
                          type="button"
                          disabled={!selected}
                          onClick={() =>
                            setSubmittedPolls((prev) => ({ ...prev, [poll.code]: true }))
                          }
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#002B49] hover:bg-[#004B87] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors cursor-pointer"
                        >
                          <span>Submit Response</span>
                          <ArrowRight className="size-4" />
                        </button>
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="size-3.5" />
                          <span>Open Wave</span>
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-[#F4F7FA] border border-border space-y-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#167D3C]">
                        <CheckCircle2 className="size-4" />
                        <span>Response Recorded</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Your choice (
                        <strong className="text-foreground">
                          {poll.options.find((o) => o.id === selected)?.label}
                        </strong>
                        ) has been logged in this session. Aggregated, weighted distributions are published once the wave closes and clears quality checks.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setSubmittedPolls((prev) => ({ ...prev, [poll.code]: false }))
                        }
                        className="text-xs font-medium text-[#004B87] hover:underline cursor-pointer"
                      >
                        Modify choice
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Polling Methodology Standards */}
      <section className="py-16 lg:py-20 bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card border border-border p-7 space-y-3">
            <ShieldCheck className="size-6 text-[#167D3C]" />
            <h3 className="text-lg font-semibold text-foreground">Anti-Duplicate Integrity</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our polling architecture separates open community pulses from verified panel waves, enforcing deduplication fingerprints and quality-control filters.
            </p>
          </div>
          <div className="bg-card border border-border p-7 space-y-3">
            <BarChart3 className="size-6 text-[#004B87]" />
            <h3 className="text-lg font-semibold text-foreground">Post-Stratification Weighting</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Commissioned institutional polls apply transparent urban/rural, age, and regional census weights with explicit margin-of-error disclosure.
            </p>
          </div>
          <div className="bg-card border border-border p-7 space-y-3">
            <Globe2 className="size-6 text-[#002B49]" />
            <h3 className="text-lg font-semibold text-foreground">Multi-Channel Reach</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Combine web embeds with SMS, WhatsApp, and GPS-verified in-person enumerators to reach populations underrepresented in online-only panels.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
