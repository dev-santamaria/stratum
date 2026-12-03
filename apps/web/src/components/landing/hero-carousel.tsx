"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

interface HeroSlide {
  id: string;
  index: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  fieldNoteTitle: string;
  fieldNoteBody: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const SLIDE_DURATION_MS = 7500;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "nairobi-hq",
    index: "01",
    shortLabel: "Nairobi HQ & Advisory",
    eyebrow: "Stratum Research Ltd • Nairobi Headquarters",
    title: "Primary Market Intelligence for Decisions That Cannot Afford Guesswork.",
    subtitle:
      "We combine ground-truth human fieldwork, public opinion polling, and vetted B2B commercial intermediation to help enterprises and investors navigate East Africa and emerging corridors.",
    image: "/images/landing-nairobi-skyline.jpg",
    alt: "Nairobi financial skyline overlooking East Africa commercial hub",
    fieldNoteTitle: "Westlands Advisory Desk",
    fieldNoteBody:
      "Direct scoping, bilateral NDA execution, and double-blind empirical research coordination across East Africa.",
    primaryCta: { label: "Commission a Study", href: "/contact?cta=COMMISSION_RESEARCH" },
    secondaryCta: { label: "Explore Insights", href: "/insights" },
  },
  {
    id: "informal-retail",
    index: "02",
    shortLabel: "Informal Retail Ground Truth",
    eyebrow: "Primary Fieldwork • Traditional Trade Channels",
    title: "See the Opportunity. Understand the Market. Make the Connection.",
    subtitle:
      "Capturing authentic consumer demand where everyday retail commerce actually transacts—inside neighborhood dukas, open-air wholesale markets, and subnational distribution corridors.",
    image: "/images/landing-market-produce.jpg",
    alt: "Vibrant East African open-air retail market and trade activity",
    fieldNoteTitle: "GPS-Geofenced Field Audits",
    fieldNoteBody:
      "Vernacular interviews, off-shelf pricing sweeps, and working-capital turnover telemetry verified on the ground.",
    primaryCta: { label: "Our 5-Stage Methodology", href: "/how-we-work" },
    secondaryCta: { label: "Inspect Sample Briefs", href: "/research-briefs" },
  },
  {
    id: "growth-gateways",
    index: "03",
    shortLabel: "Commercial Expansion",
    eyebrow: "Market Access & Feasibility • Emerging Gateways",
    title: "Connecting Enterprises to High-Growth African Commercial Markets.",
    subtitle:
      "Multi-market feasibility sizing, competitor margin diagnostics, and physical partner due diligence structured for confident capital deployment across frontier urban centers.",
    image: "/images/landing-skyline.jpg",
    alt: "Modern African metropolitan business district skyline",
    fieldNoteTitle: "Counterparty Due Diligence",
    fieldNoteBody:
      "On-site warehouse verification, regulatory licensing checks, and structured bilateral Deal Rooms.",
    primaryCta: { label: "Explore 6 Services", href: "/services" },
    secondaryCta: { label: "Industry Practices", href: "/industries" },
  },
  {
    id: "macro-foresight",
    index: "04",
    shortLabel: "Polling & Applied A.I.",
    eyebrow: "Stratum Polls & Stratum A.I. • Longitudinal Foresight",
    title: "Clear Empirical Foresight Across Dynamic Frontier Economies.",
    subtitle:
      "Pairing recurring public opinion pulses and applied econometric models with hands-on corporate A.I. enablement so leadership teams act on verified signals rather than market noise.",
    image: "/images/landing-savannah-aerial.jpg",
    alt: "Expansive aerial African landscape symbolizing strategic foresight",
    fieldNoteTitle: "Stratum Polls & A.I. Lab",
    fieldNoteBody:
      "Post-stratified opinion tracking, anomaly-checked datasets, and workplace A.I. productivity training.",
    primaryCta: { label: "Open Stratum Polls", href: "/polls" },
    secondaryCta: { label: "View Portfolio Pillars", href: "/portfolio" },
  },
  {
    id: "trade-corridors",
    index: "05",
    shortLabel: "Bilateral Trade Corridors",
    eyebrow: "South-South Intermediation • Maritime & Overland Corridors",
    title: "Navigating Supply Chains & Cross-Border Trade Corridors.",
    subtitle:
      "Evaluating port turnaround dynamics, direct factory sourcing between Asia and Africa, and escrow-backed commercial marketplace execution via Stratum Digital.",
    image: "/images/landing-port.jpg",
    alt: "Maritime container port and cross-border logistics infrastructure",
    fieldNoteTitle: "Stratum Digital & Escrow",
    fieldNoteBody:
      "Verified supplier storefronts, B2B trade auctions, and milestone-protected cross-border settlement.",
    primaryCta: { label: "Visit Marketplace", href: "/marketplace" },
    secondaryCta: { label: "Discuss Market Entry", href: "/contact?cta=DISCUSS_MARKET_ENTRY" },
  },
];

/**
 * Innovative Gartner-grade photographic Hero Carousel featuring:
 *   - Smooth crossfading full-bleed photography with architectural Midnight Navy mask
 *   - Dynamic active-slide Field Briefing panel + anchored Institutional Gateway links
 *   - Interactive bottom 5-chapter index rail with animated progress bar & pause/play control
 */
export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered) return;
    const timer = setInterval(nextSlide, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, nextSlide]);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section
      aria-label="Featured institutional highlights"
      className="relative bg-[#002B49] text-white overflow-hidden border-b border-[#12466E]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Crossfading Full-Bleed Background Photography Layer */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className={`object-cover object-center transition-transform duration-[8000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
                sizes="100vw"
              />
              {/* Crisp Architectural Midnight Navy Editorial Gradient Mask */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#04182B]/96 via-[#002B49]/88 to-[#002B49]/62" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04182B]/85 via-transparent to-[#04182B]/35" />
            </div>
          );
        })}
      </div>

      {/* 2. Main Editorial Hero Grid */}
      <div className="relative z-10 institutional-container pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[430px] lg:min-h-[470px]">
          {/* Left 7 Columns: Dynamic Slide Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#22C55E]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
                {activeSlide.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08] text-white">
              {activeSlide.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal">
              {activeSlide.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href={activeSlide.primaryCta.href}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white text-[#002B49] hover:bg-slate-100 text-[15px] font-semibold transition-colors rounded-[2px]"
              >
                <span>{activeSlide.primaryCta.label}</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href={activeSlide.secondaryCta.href}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/40 bg-[#002B49]/40 backdrop-blur-xs hover:bg-white/15 text-white text-[15px] font-medium transition-colors rounded-[2px]"
              >
                <span>{activeSlide.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          {/* Right 5 Columns: Anchored Institutional Gateway + Active Slide Focus Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/98 text-[#0C1E33] border-t-[4px] border-t-[#167D3C] shadow-2xl">
              {/* Dynamic Active Field Focus */}
              <div className="px-6 sm:px-7 py-5 bg-[#F4F7FA] border-b border-border space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#167D3C]">
                    Active Desk Focus
                  </span>
                  <span className="font-mono text-muted-foreground">
                    {activeSlide.index} / 0{HERO_SLIDES.length}
                  </span>
                </div>
                <h2 className="text-base font-semibold text-foreground">
                  {activeSlide.fieldNoteTitle}
                </h2>
                <p className="text-sm text-muted-foreground leading-snug">
                  {activeSlide.fieldNoteBody}
                </p>
              </div>

              {/* Quick Institutional Entrypoints */}
              <div className="divide-y divide-border">
                <Link
                  href="/how-we-work"
                  className="flex items-center justify-between gap-4 px-6 sm:px-7 py-4 hover:bg-[#F4F7FA] transition-colors group"
                >
                  <div>
                    <div className="text-sm font-semibold text-foreground group-hover:text-[#004B87]">
                      5-Stage Research &amp; Quality Methodology
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Ethical fieldwork, informed consent &amp; double-blind quality review
                    </p>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground group-hover:text-[#004B87] shrink-0" />
                </Link>

                <Link
                  href="/polls"
                  className="flex items-center justify-between gap-4 px-6 sm:px-7 py-4 hover:bg-[#F4F7FA] transition-colors group"
                >
                  <div>
                    <div className="text-sm font-semibold text-foreground group-hover:text-[#004B87]">
                      Stratum Polls &amp; Public Sentiment
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Open community pulses and longitudinal regional waves
                    </p>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground group-hover:text-[#004B87] shrink-0" />
                </Link>

                <Link
                  href="/marketplace"
                  className="flex items-center justify-between gap-4 px-6 sm:px-7 py-4 hover:bg-[#F4F7FA] transition-colors group"
                >
                  <div>
                    <div className="text-sm font-semibold text-foreground group-hover:text-[#004B87]">
                      Stratum Marketplace &amp; Products
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Curated commercial goods, regional products &amp; vetted sellers
                    </p>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground group-hover:text-[#004B87] shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. INNOVATIVE INTERACTIVE CHAPTER INDEX RAIL */}
      <div className="relative z-10 border-t border-white/15 bg-[#04182B]/80 backdrop-blur-md">
        <div className="institutional-container flex items-stretch justify-between gap-4">
          {/* Desktop 5-Chapter Interactive Tabs */}
          <div className="hidden md:grid grid-cols-5 flex-1 divide-x divide-white/10">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  className={`relative text-left px-4 py-4 transition-colors cursor-pointer group ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {/* Animated Top Accent Line */}
                  <span
                    className={`absolute top-0 left-0 h-[3px] transition-all duration-500 ${
                      isActive ? "w-full bg-[#22C55E]" : "w-0 bg-sky-400 group-hover:w-1/3"
                    }`}
                  />
                  <div className="font-mono text-[11px] text-sky-300 mb-0.5">{slide.index}</div>
                  <div className="text-xs font-medium leading-snug truncate">
                    {slide.shortLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile Slide Indicator */}
          <div className="flex md:hidden items-center gap-2 py-3.5 text-xs text-slate-200">
            <span className="font-mono font-semibold text-[#22C55E]">{activeSlide.index}</span>
            <span className="truncate font-medium">{activeSlide.shortLabel}</span>
          </div>

          {/* Compact Carousel Controls (Prev / Play-Pause / Next) */}
          <div className="flex items-center gap-1.5 py-2.5 pl-3 border-l border-white/10 shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="p-2 border border-white/20 hover:bg-white/15 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
              className="p-2 border border-white/20 hover:bg-white/15 text-white transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="p-2 border border-white/20 hover:bg-white/15 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
