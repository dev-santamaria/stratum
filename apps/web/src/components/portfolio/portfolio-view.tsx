"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Vote,
  TrendingUp,
  Globe2,
  Cpu,
  ArrowRight,
  Filter,
  RefreshCw,
} from "lucide-react";

export interface PillarData {
  index: string;
  id: string;
  name: string;
  kicker: string;
  description: string;
  accent: string;
  iconBg: string;
  icon: React.ElementType;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export const PORTFOLIO_PILLARS: PillarData[] = [
  {
    index: "01",
    id: "stratum-polls",
    name: "Stratum Polls",
    kicker: "Public Opinion & Consumer Telemetry",
    description:
      "Stratum collects first-hand consumer feedback and public opinion through digital and field-based polling across target populations. Operating under disciplined statistical sampling, we track brand sentiment, calibrate public opinion benchmarks, and deliver visual executive debriefs directly to decision-makers.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Vote,
    primaryCta: {
      label: "Commission a Polling Study",
      href: "/contact?cta=COMMISSION_RESEARCH&service=STRATUM_POLLS",
    },
    secondaryCta: {
      label: "Open Stratum Polls Hub",
      href: "/polls",
    },
  },
  {
    index: "02",
    id: "stratum-consulting",
    name: "Stratum Consulting",
    kicker: "Strategy & Business Intermediation",
    description:
      "Stratum Consulting delivers executive advisory on route-to-market optimization, competitive positioning, and B2B intermediation. We build practical strategies across traditional and modern retail channels, vet regional distributor networks, conduct counterpart due diligence, and support cross-border deal rooms.",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: TrendingUp,
    primaryCta: {
      label: "Request Strategic Consultation",
      href: "/contact?cta=STRATEGIC_PARTNER&service=STRATUM_CONSULTING",
    },
    secondaryCta: {
      label: "Explore B2B Intermediation",
      href: "/services#intermediation",
    },
  },
  {
    index: "03",
    id: "stratum-digital",
    name: "Stratum Digital",
    kicker: "Hybrid Marketplace & Research Store",
    description:
      "Stratum Digital operates our research store and commercial marketplace gateway where clients access syndicated dossiers, curated datasets, and vetted B2B trade storefronts—bridging empirical intelligence directly with commercial exchange.",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: Globe2,
    primaryCta: {
      label: "Visit Stratum Marketplace",
      href: "/marketplace",
    },
    secondaryCta: {
      label: "Inquire as a Vendor",
      href: "/contact?cta=REQUEST_INTELLIGENCE&service=STRATUM_DIGITAL",
    },
  },
  {
    index: "04",
    id: "stratum-ai",
    name: "Stratum A.I.",
    kicker: "Applied Analytics & AI Advisory",
    description:
      "Stratum A.I. deploys practical machine learning and econometric workflows to clean, code, and model primary field datasets—supporting anomaly screening, consumer cohort clustering, and pricing analysis alongside practical AI readiness training for client organizations.",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: Cpu,
    primaryCta: {
      label: "Request A.I. Consultation",
      href: "/contact?cta=COMMISSION_RESEARCH&service=STRATUM_AI",
    },
    secondaryCta: {
      label: "Explore Applied Insights",
      href: "/insights",
    },
  },
];

export function PortfolioView() {
  const [activePillar, setActivePillar] = useState<string>("all");

  useEffect(() => {
    const handleHash = () => {
      if (typeof window === "undefined") return;
      const rawHash = window.location.hash.replace("#", "").trim().toLowerCase();
      const valid = PORTFOLIO_PILLARS.some((p) => p.id === rawHash);
      if (valid) {
        setActivePillar(rawHash);
      } else if (rawHash === "all" || !rawHash) {
        setActivePillar("all");
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const selectTab = (id: string) => {
    setActivePillar(id);
    if (typeof window !== "undefined") {
      if (id === "all") {
        window.history.pushState(null, "", window.location.pathname);
      } else {
        window.location.hash = id;
      }
    }
  };

  const singlePillar = PORTFOLIO_PILLARS.find((p) => p.id === activePillar);
  const isFiltered = activePillar !== "all" && singlePillar !== undefined;

  return (
    <section className="py-16 sm:py-24 bg-background border-b border-border">
      <div className="institutional-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Practice Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Strategic Portfolio Divisions
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Filter by division to review its mandate, methodological focus, and direct entry points.
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-5">
          <button
            type="button"
            onClick={() => selectTab("all")}
            className={`px-4 py-2.5 text-sm font-semibold rounded-[2px] transition-colors cursor-pointer ${
              activePillar === "all"
                ? "bg-[#002B49] text-white"
                : "bg-[#F4F7FA] dark:bg-muted/40 hover:bg-muted text-foreground border border-border"
            }`}
          >
            All Four Pillars
          </button>

          {PORTFOLIO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isActive = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => selectTab(pillar.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-[2px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#002B49] text-white font-semibold"
                    : "bg-[#F4F7FA] dark:bg-muted/40 hover:bg-muted text-foreground border border-border"
                }`}
              >
                <Icon className="size-4" />
                <span>{pillar.name}</span>
              </button>
            );
          })}
        </div>

        {/* Filtered Spotlight View */}
        {isFiltered && singlePillar && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 border border-border bg-[#F4F7FA] dark:bg-muted/40">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Filter className="size-4 text-[#004B87] shrink-0" />
                <span>
                  Focused Division: <strong className="text-[#002B49] dark:text-sky-300">{singlePillar.name}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => selectTab("all")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw className="size-3.5" />
                <span>View All 4 Pillars</span>
              </button>
            </div>

            <div
              id={singlePillar.id}
              className="bg-[#002B49] text-white border border-[#0E3F63] p-8 sm:p-10 lg:p-12 space-y-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
                <div className="flex items-start gap-4">
                  <div className="size-12 bg-white/10 border border-white/20 flex items-center justify-center text-sky-200 shrink-0">
                    <singlePillar.icon className="size-6" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase tracking-[0.14em] text-sky-200 block">
                      Pillar {singlePillar.index} &middot; {singlePillar.kicker}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {singlePillar.name}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-slate-100 max-w-4xl">
                {singlePillar.description}
              </p>

              <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-3.5">
                <Link
                  href={singlePillar.primaryCta.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
                >
                  <span>{singlePillar.primaryCta.label}</span>
                  <ArrowRight className="size-4" />
                </Link>

                {singlePillar.secondaryCta && (
                  <Link
                    href={singlePillar.secondaryCta.href}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
                  >
                    <span>{singlePillar.secondaryCta.label}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* All Pillars Grid */}
        {!isFiltered && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PORTFOLIO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  id={pillar.id}
                  className={`bg-card border border-border border-t-[3px] ${pillar.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#004B87] transition-colors scroll-mt-28`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${pillar.iconBg}`}>
                        <Icon className="size-5" />
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          Pillar {pillar.index}
                        </span>
                        <button
                          type="button"
                          onClick={() => selectTab(pillar.id)}
                          className="text-xs font-semibold text-[#004B87] hover:underline cursor-pointer"
                        >
                          Focus View &rarr;
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#004B87] block">
                        {pillar.kicker}
                      </span>
                      <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                        {pillar.name}
                      </h3>
                    </div>

                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={pillar.primaryCta.href}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                    >
                      <span>{pillar.primaryCta.label}</span>
                      <ArrowRight className="size-4" />
                    </Link>

                    {pillar.secondaryCta && (
                      <Link
                        href={pillar.secondaryCta.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline"
                      >
                        <span>{pillar.secondaryCta.label}</span>
                        <ArrowRight className="size-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
