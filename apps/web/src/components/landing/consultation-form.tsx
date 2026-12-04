"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Send,
} from "lucide-react";

export type CallToActionType =
  | "COMMISSION_RESEARCH"
  | "REQUEST_INTELLIGENCE"
  | "EXPLORE_INVESTMENT"
  | "DISCUSS_MARKET_ENTRY"
  | "STRATEGIC_PARTNER";

export interface ConsultationFormProps {
  initialCta?: CallToActionType;
  initialService?: string;
  className?: string;
  onServiceChange?: (serviceId: string) => void;
}

const SERVICE_OPTIONS = [
  { value: "", label: "Not sure yet — help us choose" },
  { value: "01_RESEARCH", label: "01 · Research (market research, consumer insights, brand tracking)" },
  { value: "02_INTELLIGENCE", label: "02 · Intelligence (market analysis, competitor intelligence)" },
  { value: "03_OPPORTUNITY", label: "03 · Opportunity (investment screening, sector mapping)" },
  { value: "04_INTERMEDIATION", label: "04 · Intermediation (partner due diligence, B2B connections)" },
  { value: "05_MARKET_ACCESS", label: "05 · Market Access (market-entry support, expansion strategy)" },
  { value: "06_DIGITAL_MARKET", label: "06 · Digital Market (Stratum Marketplace / vendor onboarding)" },
];

const MARKET_OPTIONS = [
  "Kenya",
  "East Africa (Kenya, Uganda, Tanzania, Rwanda)",
  "West Africa",
  "Southern Africa",
  "Multi-Country / Pan-African",
  "Other / Not yet decided",
];

const TIMEFRAME_OPTIONS = [
  "Immediate (within 30 days)",
  "1 to 3 months",
  "3 to 6 months",
  "Exploratory / early planning",
];

function ConsultationFormContent({
  className = "",
}: ConsultationFormProps) {
  const searchParams = useSearchParams();
  const urlService = searchParams?.get("service") || "";
  const urlProduct = searchParams?.get("product") || "";
  const urlBrief = searchParams?.get("brief") || "";
  const urlReport = searchParams?.get("report") || "";
  const urlTopic = searchParams?.get("topic") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [decision, setDecision] = useState("");
  const [showOptional, setShowOptional] = useState(Boolean(urlService));

  const [organisation, setOrganisation] = useState("");
  const [targetMarket, setTargetMarket] = useState(MARKET_OPTIONS[0]);
  const [requiredService, setRequiredService] = useState(
    SERVICE_OPTIONS.some((s) => s.value === urlService) ? urlService : ""
  );
  const [timeframe, setTimeframe] = useState(TIMEFRAME_OPTIONS[1]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const context = urlProduct
      ? `Marketplace inquiry regarding: ${urlProduct}\n\n`
      : urlBrief
        ? `Requesting detailed brief for: ${urlBrief}\n\n`
        : urlReport
          ? `Inquiry regarding report: ${urlReport}\n\n`
          : urlTopic
            ? `Inquiry related to: ${urlTopic}\n\n`
            : "";

    if (context) {
      setDecision((prev) => (prev.trim().length > 0 ? prev : context));
    }
    if (urlService && SERVICE_OPTIONS.some((s) => s.value === urlService)) {
      setRequiredService(urlService);
      setShowOptional(true);
    }
  }, [urlService, urlProduct, urlBrief, urlReport, urlTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`border border-border border-t-[3px] border-t-[#167D3C] bg-card p-8 sm:p-10 space-y-6 ${className}`}>
        <div className="size-11 bg-[#167D3C]/10 text-[#167D3C] border border-[#167D3C]/25 flex items-center justify-center">
          <CheckCircle2 className="size-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#061E34] dark:text-white">
            Thank you, {name || "Partner"}.
          </h3>
          <p className="text-[15px] text-muted-foreground leading-relaxed max-w-lg">
            Your note has been recorded for our Nairobi advisory desk. We will review your question, clarify the scope with you, and outline what a study could cover.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setDecision("");
            }}
            className="px-5 py-2.5 rounded-[2px] border border-border bg-background hover:bg-muted text-sm font-semibold cursor-pointer"
          >
            Send another inquiry
          </button>
          <a
            href="https://wa.me/254721154382"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
          >
            <MessageSquare className="size-4" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`border border-border border-t-[3px] border-t-[#061E34] bg-card p-7 sm:p-9 ${className}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Three Core Required Fields (Matching PDF Page 8) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="block text-sm font-semibold text-foreground">
              Name <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-email" className="block text-sm font-semibold text-foreground">
              Work email <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-decision" className="block text-sm font-semibold text-foreground">
            What decision are you trying to make? <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-decision"
            required
            rows={4}
            placeholder="Example: We are evaluating a new distribution model in Kenya and want to test demand and find suitable partners."
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            className="w-full p-4 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87]"
          />
        </div>

        {/* Optional Scoping Details (Collapsible so quick inquiries stay effortless) */}
        <div className="border-t border-border pt-4">
          <button
            type="button"
            onClick={() => setShowOptional((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#004B87] hover:underline cursor-pointer"
          >
            <ChevronDown
              className={`size-4 transition-transform ${showOptional ? "rotate-180" : ""}`}
            />
            <span>
              {showOptional
                ? "Hide optional scoping details"
                : "Add optional scoping details (organisation, target market, service, timeframe)"}
            </span>
          </button>

          {showOptional && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border/60">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">
                  Organisation (optional)
                </label>
                <input
                  type="text"
                  placeholder="Company or institution"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">
                  Target market (optional)
                </label>
                <select
                  value={targetMarket}
                  onChange={(e) => setTargetMarket(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                >
                  {MARKET_OPTIONS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">
                  Required service (optional)
                </label>
                <select
                  value={requiredService}
                  onChange={(e) => setRequiredService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                >
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">
                  Expected timeframe (optional)
                </label>
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                >
                  {TIMEFRAME_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Submit Row */}
        <div className="pt-2 space-y-3">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Send inquiry</span>
            <Send className="size-4" />
          </button>
          <p className="text-xs text-muted-foreground">
            No confidential documents are needed at this stage.
          </p>
        </div>
      </form>
    </div>
  );
}

export function ConsultationForm(props: ConsultationFormProps) {
  return (
    <Suspense
      fallback={
        <div className="p-10 border border-border bg-card text-center text-sm text-muted-foreground">
          Loading contact form...
        </div>
      }
    >
      <ConsultationFormContent {...props} />
    </Suspense>
  );
}
