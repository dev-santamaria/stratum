"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  ShieldCheck,
  Smartphone,
  Users2,
  Vote,
} from "lucide-react";

interface SamplePoll {
  code: string;
  topic: string;
  question: string;
  description: string;
  options: { id: string; label: string }[];
}

const SAMPLE_POLLS: SamplePoll[] = [
  {
    code: "SAMPLE-01",
    topic: "Consumer Retail",
    question:
      "Which payment method do you use most often for everyday neighborhood shop purchases?",
    description:
      "Example of a single-question consumer pulse used to measure everyday cash vs. digital payment habits.",
    options: [
      { id: "mobile-money", label: "Mobile Money (M-Pesa / Airtel Money)" },
      { id: "cash", label: "Physical Cash (Coins & Small Notes)" },
      { id: "card-qr", label: "Bank Card / Tap-to-Pay / QR" },
      { id: "credit", label: "Shopkeeper Tab / End-of-Month Credit" },
    ],
  },
  {
    code: "SAMPLE-02",
    topic: "Sustainability & Packaging",
    question:
      "What single factor would most encourage your household to recycle old electronics or batteries?",
    description:
      "Example of a public-interest sentiment question testing practical household incentives.",
    options: [
      { id: "voucher", label: "Trade-in discount toward a new item" },
      { id: "refund", label: "Small mobile-money refund on drop-off" },
      { id: "nearby", label: "Convenient neighborhood drop-off point" },
      { id: "info", label: "Clear guidance on safe disposal locations" },
    ],
  },
  {
    code: "SAMPLE-03",
    topic: "Business & Trade",
    question:
      "For growing businesses, what is the biggest challenge when testing a new product in the market?",
    description:
      "Example of a B2B pulse used to prioritize commercial research and advisory focus.",
    options: [
      { id: "pricing", label: "Setting the right retail price point" },
      { id: "distributors", label: "Finding dependable local distributors" },
      { id: "awareness", label: "Understanding real customer preferences" },
      { id: "packaging", label: "Choosing affordable, durable pack sizes" },
    ],
  },
];

const HOW_POLLS_WORK = [
  {
    step: "01",
    title: "Clear Question Design",
    icon: ClipboardCheck,
    description:
      "We help organizations frame neutral, unbiased poll questions in English, Kiswahili, or local languages so respondents give honest answers.",
  },
  {
    step: "02",
    title: "Online & Field Reach",
    icon: Smartphone,
    description:
      "Polls run across web links, mobile pulses, and—where needed—assisted in-person fieldwork so non-digital audiences are not left out.",
  },
  {
    step: "03",
    title: "Clean Visual Summaries",
    icon: BarChart3,
    description:
      "Responses are verified, cleaned for duplicates, and delivered as clear percentage breakdowns, cross-tabs, and concise decision notes.",
  },
];

export default function PollsPage() {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        backgroundImage="/images/landing-reaction.jpg"
        eyebrow="Stratum Polls • Public & Consumer Feedback"
        title="Fast, Structured Polling for Real-World Decisions"
        description="Stratum Polls helps businesses, brands, and organizations gather direct opinion and consumer feedback through simple online pulses and field-assisted questionnaires."
        breadcrumbs={[{ label: "Stratum Polls" }]}
        actions={
          <>
            <a
              href="#sample-polls"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
            >
              <Vote className="size-4" />
              <span>Try Sample Polls</span>
            </a>
            <Link
              href="/contact?cta=COMMISSION_RESEARCH&service=01_RESEARCH"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Commission a Poll</span>
              <ArrowRight className="size-4" />
            </Link>
          </>
        }
      />

      {/* About Stratum Polls */}
      <section className="py-16 sm:py-20 bg-background border-b border-border">
        <div className="institutional-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                About Stratum Polls
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                What Stratum Polls Does
              </h2>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Whether you want to test a brand message, gauge consumer sentiment before launching a product, or gather structured community feedback, Stratum Polls makes primary polling straightforward and transparent.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                  <span>Brand awareness, customer satisfaction, and concept checks</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                  <span>Public-interest and sector sentiment pulses</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                  <span>Private client polls or open community waves</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {HOW_POLLS_WORK.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-6 border border-border border-t-[3px] border-t-[#002B49] bg-[#F4F7FA] dark:bg-card space-y-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="size-9 bg-[#002B49] text-white flex items-center justify-center">
                        <Icon className="size-4.5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sample Polls */}
      <section id="sample-polls" className="py-16 sm:py-24 bg-[#F4F7FA] dark:bg-card/40 border-b border-border scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                Interactive Demonstration
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Sample Polls — See How It Works
              </h2>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Below are sample polls illustrating the clean, mobile-friendly experience respondents see when participating in a Stratum Poll. Select an option to test submitting a response.
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1.5 bg-background border border-border text-muted-foreground shrink-0">
              Interactive Preview &middot; Sample Questions
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {SAMPLE_POLLS.map((poll) => {
              const chosen = selections[poll.code];
              const isSubmitted = Boolean(submitted[poll.code]);

              return (
                <article
                  key={poll.code}
                  className="bg-background border border-border border-t-[3px] border-t-[#004B87] p-6 sm:p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs border-b border-border pb-3">
                      <span className="font-mono font-semibold text-[#004B87]">
                        {poll.code}
                      </span>
                      <span className="font-semibold text-[#167D3C]">{poll.topic}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground leading-snug">
                      {poll.question}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {poll.description}
                    </p>

                    <div className="space-y-2 pt-1">
                      {poll.options.map((opt) => {
                        const isSelected = chosen === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={isSubmitted}
                            onClick={() =>
                              setSelections((prev) => ({ ...prev, [poll.code]: opt.id }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 border text-sm transition-colors flex items-center gap-2.5 cursor-pointer disabled:cursor-default ${
                              isSelected
                                ? "border-[#004B87] bg-[#F4F7FA] dark:bg-muted text-foreground font-semibold"
                                : "border-border bg-background hover:border-[#004B87]/60 text-foreground/90"
                            }`}
                          >
                            <span
                              className={`size-4 rounded-full border shrink-0 flex items-center justify-center ${
                                isSelected ? "border-[#004B87] bg-[#004B87]" : "border-border"
                              }`}
                            >
                              {isSelected && <span className="size-1.5 rounded-full bg-white" />}
                            </span>
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    {isSubmitted ? (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#167D3C]">
                          <CheckCircle2 className="size-4 shrink-0" />
                          <span>Sample response recorded!</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted((prev) => ({ ...prev, [poll.code]: false }));
                            setSelections((prev) => {
                              const copy = { ...prev };
                              delete copy[poll.code];
                              return copy;
                            });
                          }}
                          className="text-xs font-semibold text-[#004B87] hover:underline cursor-pointer"
                        >
                          Reset Sample Poll
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={!chosen}
                        onClick={() =>
                          setSubmitted((prev) => ({ ...prev, [poll.code]: true }))
                        }
                        className="w-full py-2.5 px-4 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Submit Sample Response
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Custom Polling Mandates
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Want to Run a Dedicated Poll for Your Brand or Organization?
            </h2>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              Share your target audience and key questions with our Nairobi team—we will scope a digital or field-assisted polling study tailored to your budget and timeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH&service=01_RESEARCH"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Commission a Poll</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>View Research Reports</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
