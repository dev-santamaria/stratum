"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Building2,
  User,
  Mail,
  Phone,
  Globe2,
  Clock,
  Send,
  MessageSquare,
  Lock,
  ChevronDown,
  Check,
  Compass,
  Layers,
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

export interface DropdownItem {
  value: string;
  label: string;
  badge?: string;
  hint?: string;
}

export const OBJECTIVE_OPTIONS: DropdownItem[] = [
  {
    value: "COMMISSION_RESEARCH",
    label: "Commission a Research Study",
    badge: "Research",
    hint: "Quantitative & qualitative field studies, retail audits & consumer insights",
  },
  {
    value: "REQUEST_INTELLIGENCE",
    label: "Request Market Intelligence",
    badge: "Intelligence",
    hint: "Competitor tracking, pricing analysis, market sizing & sector diagnostics",
  },
  {
    value: "EXPLORE_INVESTMENT",
    label: "Explore Commercial & Investment Opportunities",
    badge: "Opportunity",
    hint: "Opportunity screening, sector mapping & commercial feasibility",
  },
  {
    value: "DISCUSS_MARKET_ENTRY",
    label: "Discuss Market Entry & Expansion",
    badge: "Market Access",
    hint: "Market-entry roadmaps, local partner identification & distribution strategy",
  },
  {
    value: "STRATEGIC_PARTNER",
    label: "Marketplace Vendor / Strategic Partnership",
    badge: "Partnership",
    hint: "List products on Stratum Marketplace, B2B sourcing & distributor introductions",
  },
];

export const SERVICE_OPTIONS: DropdownItem[] = [
  { value: "01_RESEARCH", label: "01 · Research Practice", badge: "Research", hint: "Consumer insights, retail audits, brand tracking" },
  { value: "02_INTELLIGENCE", label: "02 · Intelligence Practice", badge: "Intelligence", hint: "Competitor intelligence, pricing models, market sizing" },
  { value: "03_OPPORTUNITY", label: "03 · Opportunity Practice", badge: "Opportunity", hint: "Investment screening, sector mapping" },
  { value: "04_INTERMEDIATION", label: "04 · Intermediation Practice", badge: "Intermediation", hint: "B2B connections, distributor & supplier vetting" },
  { value: "05_MARKET_ACCESS", label: "05 · Market Access Practice", badge: "Market Access", hint: "Market-entry strategy & expansion support" },
  { value: "06_DIGITAL_MARKET", label: "06 · Stratum Marketplace", badge: "Marketplace", hint: "Product listings, vendor onboarding & bulk orders" },
  { value: "MULTI_SERVICE", label: "Integrated / Multi-Practice Scope", badge: "Integrated", hint: "Combined cross-practice commercial mandate" },
];

export const TARGET_MARKET_OPTIONS: DropdownItem[] = [
  { value: "Kenya", label: "Kenya (Domestic Market)", hint: "Nairobi, Mombasa, Kisumu & regional counties" },
  { value: "East Africa", label: "East Africa (Kenya, Tanzania, Uganda, Rwanda)", hint: "East African regional commercial corridors" },
  { value: "West Africa", label: "West Africa", hint: "ECOWAS consumer & commercial markets" },
  { value: "Southern Africa", label: "Southern Africa", hint: "SADC retail & industrial markets" },
  { value: "Pan-African", label: "Multi-Country / Pan-African Scope", hint: "Cross-regional commercial mandate" },
  { value: "International Inbound", label: "International Entry into Africa", hint: "Inbound advisory from Europe, Asia, or Americas" },
  { value: "Other", label: "Other / Custom Geography", hint: "Specify target geography in your message" },
];

export const TIMEFRAME_OPTIONS: DropdownItem[] = [
  { value: "IMMEDIATE", label: "Immediate (Within 30 Days)", hint: "Active requirement needing prompt scoping" },
  { value: "NEAR_TERM", label: "1 to 3 Months", hint: "Planning for the upcoming quarter" },
  { value: "STRATEGIC", label: "3 to 6 Months", hint: "Mid-term strategic project or launch" },
  { value: "EXPLORATORY", label: "Exploratory / Early Planning", hint: "Initial feasibility conversation" },
];

function InstitutionalDropdown({
  label,
  options,
  value,
  onChange,
  icon: Icon,
  required = false,
}: {
  label: string;
  options: DropdownItem[];
  value: string;
  onChange: (val: string) => void;
  icon?: React.ElementType;
  required?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="space-y-2" ref={dropdownRef}>
      <label className="block text-sm font-medium text-foreground">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[2px] border text-left text-sm transition-colors cursor-pointer ${
            isOpen
              ? "border-[#004B87] ring-1 ring-[#004B87] bg-background"
              : "border-border bg-background hover:border-[#004B87]/60"
          }`}
        >
          <div className="flex items-center gap-2.5 truncate">
            {Icon && <Icon className="size-4 text-[#004B87] shrink-0" />}
            <span className="truncate font-medium text-foreground">{selected.label}</span>
          </div>
          <ChevronDown
            className={`size-4 text-muted-foreground shrink-0 transition-transform duration-150 ${
              isOpen ? "rotate-180 text-[#004B87]" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1 w-full rounded-[2px] border border-border bg-background shadow-xl py-1 max-h-64 overflow-y-auto">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-start justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#F4F7FA] dark:bg-muted text-[#002B49] dark:text-sky-300 font-semibold"
                      : "text-foreground hover:bg-[#F4F7FA]/70 dark:hover:bg-muted/60"
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-sm truncate">{opt.label}</div>
                    {opt.hint && (
                      <p className="text-xs text-muted-foreground font-normal truncate">
                        {opt.hint}
                      </p>
                    )}
                  </div>
                  {isSelected && <Check className="size-4 text-[#167D3C] shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function ConsultationFormContent({
  initialCta = "COMMISSION_RESEARCH",
  initialService = "01_RESEARCH",
  className = "",
  onServiceChange,
}: ConsultationFormProps) {
  const searchParams = useSearchParams();
  const urlCta = searchParams?.get("cta") as string | null;
  const urlService = searchParams?.get("service") as string | null;
  const urlProduct = searchParams?.get("product") as string | null;

  const [selectedObjective, setSelectedObjective] = useState<string>(
    urlCta && OBJECTIVE_OPTIONS.some((o) => o.value === urlCta) ? urlCta : initialCta
  );
  const [requiredService, setRequiredService] = useState<string>(() => {
    if (urlService && SERVICE_OPTIONS.some((s) => s.value === urlService)) {
      return urlService;
    }
    if (urlService === "STRATUM_DIGITAL") return "06_DIGITAL_MARKET";
    const effectiveCta = urlCta && OBJECTIVE_OPTIONS.some((o) => o.value === urlCta) ? urlCta : initialCta;
    if (effectiveCta === "COMMISSION_RESEARCH") return "01_RESEARCH";
    if (effectiveCta === "REQUEST_INTELLIGENCE") return "02_INTELLIGENCE";
    if (effectiveCta === "EXPLORE_INVESTMENT") return "03_OPPORTUNITY";
    if (effectiveCta === "DISCUSS_MARKET_ENTRY") return "05_MARKET_ACCESS";
    if (effectiveCta === "STRATEGIC_PARTNER") return "04_INTERMEDIATION";
    return initialService;
  });
  const [organisation, setOrganisation] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [targetMarket, setTargetMarket] = useState<string>(TARGET_MARKET_OPTIONS[0].value);
  const [expectedTimeframe, setExpectedTimeframe] = useState<string>(TIMEFRAME_OPTIONS[1].value);
  const [businessChallenge, setBusinessChallenge] = useState(
    urlProduct ? `Marketplace inquiry regarding: ${urlProduct}\n\n` : ""
  );
  const [submitted, setSubmitted] = useState(false);

  const handleObjectiveChange = (newCta: string) => {
    setSelectedObjective(newCta);
    let mappedService = "01_RESEARCH";
    if (newCta === "COMMISSION_RESEARCH") mappedService = "01_RESEARCH";
    else if (newCta === "REQUEST_INTELLIGENCE") mappedService = "02_INTELLIGENCE";
    else if (newCta === "EXPLORE_INVESTMENT") mappedService = "03_OPPORTUNITY";
    else if (newCta === "DISCUSS_MARKET_ENTRY") mappedService = "05_MARKET_ACCESS";
    else if (newCta === "STRATEGIC_PARTNER") mappedService = "04_INTERMEDIATION";

    setRequiredService(mappedService);
    if (onServiceChange) onServiceChange(mappedService);
  };

  useEffect(() => {
    if (urlCta && OBJECTIVE_OPTIONS.some((o) => o.value === urlCta)) {
      handleObjectiveChange(urlCta);
    }
    if (urlService === "STRATUM_DIGITAL") {
      setRequiredService("06_DIGITAL_MARKET");
    } else if (urlService && SERVICE_OPTIONS.some((s) => s.value === urlService)) {
      setRequiredService(urlService);
    }
    if (urlProduct) {
      setBusinessChallenge((prev) =>
        prev.trim().length > 0 ? prev : `Marketplace inquiry regarding: ${urlProduct}\n\n`
      );
    }
  }, [urlCta, urlService, urlProduct]);

  const handleServiceChange = (serviceId: string) => {
    setRequiredService(serviceId);
    if (onServiceChange) onServiceChange(serviceId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedServiceObj =
    SERVICE_OPTIONS.find((s) => s.value === requiredService) || SERVICE_OPTIONS[0];

  if (submitted) {
    return (
      <div className={`border border-border border-t-[3px] border-t-[#167D3C] bg-card p-8 sm:p-10 text-center space-y-6 ${className}`}>
        <div className="size-12 bg-[#167D3C]/10 text-[#167D3C] mx-auto flex items-center justify-center border border-[#167D3C]/25">
          <CheckCircle2 className="size-6" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <span className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
            Inquiry Received &middot; Nairobi Desk
          </span>
          <h3 className="text-2xl font-semibold text-foreground">
            Thank you, {contactName || "Partner"}.
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your inquiry on behalf of <strong className="text-foreground">{organisation || "your organization"}</strong> for{" "}
            <strong className="text-foreground">{selectedServiceObj.label}</strong> has been logged for review by our team.
          </p>
        </div>

        <div className="p-5 border border-border bg-[#F4F7FA] dark:bg-muted/30 max-w-md mx-auto text-left space-y-2.5 text-sm">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="text-muted-foreground">Assigned Practice</span>
            <span className="text-[#004B87] dark:text-sky-300 font-semibold">{selectedServiceObj.badge}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Target Market</span>
            <span className="text-foreground font-medium">{targetMarket}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Direct Desk Line</span>
            <span className="font-mono text-xs text-foreground font-semibold">+254 721 154382</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setBusinessChallenge("");
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-[2px] border border-border bg-background text-sm font-semibold hover:bg-muted transition-colors cursor-pointer"
          >
            Submit Another Inquiry
          </button>
          <a
            href="https://wa.me/254721154382"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#167D3C] text-white text-sm font-semibold hover:bg-[#126630] transition-colors"
          >
            <MessageSquare className="size-4" />
            <span>Continue on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`border border-border border-t-[3px] border-t-[#002B49] bg-card p-7 sm:p-9 space-y-8 ${className}`}>
      {/* Form Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
            Project &amp; Advisory Intake
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
            Send Us Your Brief
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground shrink-0">
          <Lock className="size-3.5 text-[#167D3C]" />
          <span>Treated Strictly Confidentially</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Step 01: Scope & Practice */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            <span className="text-[#004B87]">01</span>
            <span>Engagement Scope</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InstitutionalDropdown
              label="Primary Objective"
              options={OBJECTIVE_OPTIONS}
              value={selectedObjective}
              onChange={handleObjectiveChange}
              icon={Compass}
              required
            />

            <InstitutionalDropdown
              label="Practice Line"
              options={SERVICE_OPTIONS}
              value={requiredService}
              onChange={handleServiceChange}
              icon={Layers}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InstitutionalDropdown
              label="Target Geography"
              options={TARGET_MARKET_OPTIONS}
              value={targetMarket}
              onChange={setTargetMarket}
              icon={Globe2}
              required
            />

            <InstitutionalDropdown
              label="Expected Timeframe"
              options={TIMEFRAME_OPTIONS}
              value={expectedTimeframe}
              onChange={setExpectedTimeframe}
              icon={Clock}
              required
            />
          </div>
        </div>

        {/* Step 02: Contact Details */}
        <div className="space-y-5 border-t border-border pt-6">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            <span className="text-[#004B87]">02</span>
            <span>Your Contact Details</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Full Name <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  required
                  placeholder="Jane Mwangi"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Work Email <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Organisation <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  required
                  placeholder="Company or Institution Name"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Phone / WhatsApp <span className="text-muted-foreground font-normal">(Optional)</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="tel"
                  placeholder="+254 7XX XXX XXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87] transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Project Objectives &amp; Details <span className="text-red-600">*</span>
            </label>
            <textarea
              required
              rows={4}
              placeholder="Outline your key research question, target market, product inquiry, or partnership goals..."
              value={businessChallenge}
              onChange={(e) => setBusinessChallenge(e.target.value)}
              className="w-full p-3.5 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87] focus:border-[#004B87] leading-relaxed transition-colors"
            />
          </div>
        </div>

        {/* Submit Row */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Prefer direct contact? Call{" "}
            <a href="tel:+254721154382" className="font-mono font-semibold text-foreground hover:text-[#004B87]">
              +254 721 154382
            </a>{" "}
            or email{" "}
            <a href="mailto:info@stratumresearchltd.com" className="font-mono font-semibold text-foreground hover:text-[#004B87]">
              info@stratumresearchltd.com
            </a>
          </p>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors cursor-pointer shrink-0"
          >
            <span>Submit Inquiry</span>
            <Send className="size-4" />
          </button>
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
          Loading consultation form...
        </div>
      }
    >
      <ConsultationFormContent {...props} />
    </Suspense>
  );
}
