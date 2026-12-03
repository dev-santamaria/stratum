"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { StratumLogo } from "../brand/stratum-logo";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  UserCircle2,
  BookOpen,
  FileText,
  Compass,
  Vote,
  ShoppingBag,
  Building2,
  Briefcase,
  Cpu,
  TrendingUp,
  Layers,
  ShieldCheck,
  Mail,
} from "lucide-react";

type MegaMenuKey = "insights" | "capabilities" | "institution" | null;

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  // Close menus on route change or outside click / Escape
  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMenu = (key: MegaMenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const isInsightsActive = ["/insights", "/reports", "/blogs", "/research-briefs"].some((p) =>
    pathname.startsWith(p)
  );
  const isCapabilitiesActive = ["/portfolio", "/services", "/industries", "/solutions"].some((p) =>
    pathname.startsWith(p)
  );
  const isInstitutionActive = ["/about", "/why-stratum", "/how-we-work", "/careers", "/faq"].some((p) =>
    pathname.startsWith(p)
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-background border-b border-border transition-colors"
    >
      {/* 1. INSTITUTIONAL UTILITY BAR (Calm Midnight Navy — Zero SaaS clutter) */}
      <div className="hidden md:block w-full bg-[#002B49] text-slate-200 border-b border-[#0d3c5f]">
        <div className="institutional-container h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="font-medium text-white tracking-wide">Stratum Research Ltd</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">
              Nairobi Headquarters &bull; Independent Market Intelligence &amp; Commercial Intermediation
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@stratumresearchltd.com"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="size-3.5 text-sky-300" />
              <span>info@stratumresearchltd.com</span>
            </a>
            <Link
              href="/contact?cta=PORTAL_ACCESS"
              className="inline-flex items-center gap-1.5 text-white font-medium hover:text-sky-200 transition-colors"
            >
              <UserCircle2 className="size-3.5 text-[#22C55E]" />
              <span>Portal Sign In</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY GARTNER-STYLE NAVIGATION BAR */}
      <div className="institutional-container h-[72px] flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Stratum Research Ltd Homepage">
          <StratumLogo size="sm" />
        </Link>

        {/* Desktop Primary Navigation (Clean Sentence Case) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={() => toggleMenu("insights")}
            aria-expanded={openMenu === "insights"}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "insights" || isInsightsActive
                ? "text-[#004B87] border-b-2 border-[#004B87]"
                : "text-foreground hover:text-[#004B87]"
            }`}
          >
            <span>Insights &amp; Research</span>
            <ChevronDown
              className={`size-4 transition-transform duration-150 ${
                openMenu === "insights" ? "rotate-180 text-[#004B87]" : "text-muted-foreground"
              }`}
            />
          </button>

          <Link
            href="/polls"
            className={`px-3.5 py-2 text-[14px] font-medium transition-colors ${
              pathname.startsWith("/polls")
                ? "text-[#004B87] border-b-2 border-[#004B87]"
                : "text-foreground hover:text-[#004B87]"
            }`}
          >
            Stratum Polls
          </Link>

          <Link
            href="/marketplace"
            className={`px-3.5 py-2 text-[14px] font-medium transition-colors ${
              pathname.startsWith("/marketplace")
                ? "text-[#004B87] border-b-2 border-[#004B87]"
                : "text-foreground hover:text-[#004B87]"
            }`}
          >
            Marketplace
          </Link>

          <button
            type="button"
            onClick={() => toggleMenu("capabilities")}
            aria-expanded={openMenu === "capabilities"}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "capabilities" || isCapabilitiesActive
                ? "text-[#004B87] border-b-2 border-[#004B87]"
                : "text-foreground hover:text-[#004B87]"
            }`}
          >
            <span>Capabilities</span>
            <ChevronDown
              className={`size-4 transition-transform duration-150 ${
                openMenu === "capabilities" ? "rotate-180 text-[#004B87]" : "text-muted-foreground"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => toggleMenu("institution")}
            aria-expanded={openMenu === "institution"}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "institution" || isInstitutionActive
                ? "text-[#004B87] border-b-2 border-[#004B87]"
                : "text-foreground hover:text-[#004B87]"
            }`}
          >
            <span>Institution</span>
            <ChevronDown
              className={`size-4 transition-transform duration-150 ${
                openMenu === "institution" ? "rotate-180 text-[#004B87]" : "text-muted-foreground"
              }`}
            />
          </button>
        </nav>

        {/* Right Institutional Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/careers"
            className="px-3.5 py-2 text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Careers &amp; Fellowship
          </Link>
          <Link
            href="/contact?cta=COMMISSION_RESEARCH"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#002B49] hover:bg-[#004B87] text-white text-[14px] font-medium transition-colors rounded-[2px]"
          >
            <span>Commission a Study</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center p-2 border border-border text-foreground hover:bg-muted transition-colors"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* 3. FULL-WIDTH GARTNER-STYLE MEGA-MENU PANELS */}
      {openMenu === "insights" && (
        <div className="hidden lg:block w-full bg-background border-t border-border shadow-lg">
          <div className="institutional-container py-10 grid grid-cols-12 gap-10">
            <div className="col-span-3 space-y-3 border-r border-border pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Insights &amp; Publications
              </p>
              <h3 className="text-xl font-semibold text-foreground leading-snug">
                Primary fieldwork and structured analysis across emerging markets.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Explore published editorial essays, methodology scoping blueprints, empirical dossiers, and live public polls.
              </p>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#004B87] hover:underline"
              >
                <span>Explore Insights Hub</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="col-span-5 grid grid-cols-2 gap-6">
              <Link href="/blogs" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <BookOpen className="size-4 text-[#004B87]" />
                  <span>Editorial Essays &amp; Blogs</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Analytical dispatches on informal retail, trade corridors, sensory science, and circular economy.
                </p>
              </Link>

              <Link href="/reports" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <FileText className="size-4 text-[#004B87]" />
                  <span>Research Reports &amp; Dossiers</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Structured sector briefings and telemetry studies available for institutional licensing.
                </p>
              </Link>

              <Link href="/research-briefs" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <Compass className="size-4 text-[#167D3C]" />
                  <span>Methodology Blueprints</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Transparent sample architectures, confidence intervals, and fieldwork governance protocols.
                </p>
              </Link>

              <Link href="/polls" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <Vote className="size-4 text-[#167D3C]" />
                  <span>Stratum Polls</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Live public opinion pulses and recurring consumer sentiment trackers.
                </p>
              </Link>
            </div>

            <div className="col-span-4 bg-[#F4F7FA] border border-border p-6 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#167D3C]">
                Featured Editorial Dispatch
              </span>
              <h4 className="editorial-serif text-lg font-semibold text-foreground leading-snug">
                Why Supermarket Audits Miss Traditional African Retail: The Informal Duka Reality
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Examining daily working capital velocity and why single-coin pack sizing reshapes FMCG distribution across East Africa.
              </p>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline pt-1"
              >
                <span>Read Editorial Analysis</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {openMenu === "capabilities" && (
        <div className="hidden lg:block w-full bg-background border-t border-border shadow-lg">
          <div className="institutional-container py-10 grid grid-cols-12 gap-10">
            <div className="col-span-4 space-y-4 border-r border-border pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Four Strategic Pillars
              </p>
              <div className="space-y-3">
                {[
                  {
                    title: "Stratum Polls",
                    desc: "Digital & field-based public opinion and consumer feedback polling.",
                    href: "/polls",
                    icon: Vote,
                  },
                  {
                    title: "Stratum Consulting",
                    desc: "Route-to-market advisory, due diligence & B2B deal intermediation.",
                    href: "/portfolio#stratum-consulting",
                    icon: TrendingUp,
                  },
                  {
                    title: "Stratum Digital",
                    desc: "Curated products marketplace, regional sellers & wholesale trade.",
                    href: "/marketplace",
                    icon: ShoppingBag,
                  },
                  {
                    title: "Stratum A.I.",
                    desc: "Applied data refinement models & corporate workplace AI training.",
                    href: "/portfolio#stratum-ai",
                    icon: Cpu,
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <Link
                      key={pillar.title}
                      href={pillar.href}
                      className="flex items-start gap-3 p-2 -mx-2 hover:bg-[#F4F7FA] transition-colors group"
                    >
                      <Icon className="size-4 text-[#004B87] mt-1 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-foreground group-hover:text-[#004B87]">
                          {pillar.title}
                        </div>
                        <p className="text-xs text-muted-foreground leading-snug">{pillar.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="col-span-4 space-y-4 border-r border-border pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Practice Areas &amp; Industries
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/services" className="font-medium text-foreground hover:text-[#004B87] flex items-center justify-between">
                    <span>All Six Core Services</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="font-medium text-foreground hover:text-[#004B87] flex items-center justify-between">
                    <span>Industry Sector Practices</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="font-medium text-foreground hover:text-[#004B87] flex items-center justify-between">
                    <span>Enterprise Solutions</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="font-medium text-foreground hover:text-[#004B87] flex items-center justify-between">
                    <span>Full Portfolio Overview</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-4 bg-[#002B49] text-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                <Layers className="size-4 text-[#22C55E]" />
                <span>Bespoke Mandate Desk</span>
              </div>
              <h4 className="text-lg font-semibold leading-snug">
                Need primary fieldwork or counterparty due diligence in East Africa?
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                Our Nairobi advisory desk scopes custom quantitative, qualitative, and intermediation mandates under mutual NDA.
              </p>
              <Link
                href="/contact?cta=COMMISSION_RESEARCH"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#002B49] text-sm font-semibold hover:bg-slate-100 transition-colors"
              >
                <span>Initiate a Scoping Brief</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {openMenu === "institution" && (
        <div className="hidden lg:block w-full bg-background border-t border-border shadow-lg">
          <div className="institutional-container py-10 grid grid-cols-12 gap-10">
            <div className="col-span-4 space-y-3 border-r border-border pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                About Stratum Research Ltd
              </p>
              <h3 className="text-xl font-semibold text-foreground leading-snug">
                Built on empirical rigor, ethics governance, and direct market presence.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Headquartered in Westlands, Nairobi, Stratum combines primary human fieldwork with modern data infrastructure.
              </p>
            </div>

            <div className="col-span-8 grid grid-cols-3 gap-6">
              <Link href="/about" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <Building2 className="size-4 text-[#004B87]" />
                  <span>About Stratum</span>
                </div>
                <p className="text-sm text-muted-foreground">Our institutional mandate, mission, and leadership focus.</p>
              </Link>

              <Link href="/how-we-work" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <Compass className="size-4 text-[#004B87]" />
                  <span>How We Work</span>
                </div>
                <p className="text-sm text-muted-foreground">Our 5-stage scoping, fieldwork, ethics, and delivery protocol.</p>
              </Link>

              <Link href="/why-stratum" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <ShieldCheck className="size-4 text-[#167D3C]" />
                  <span>Why Stratum</span>
                </div>
                <p className="text-sm text-muted-foreground">Double-blind enumeration, IRB ethics standards &amp; data governance.</p>
              </Link>

              <Link href="/careers" className="group space-y-1.5">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  <Briefcase className="size-4 text-[#167D3C]" />
                  <span>Careers &amp; Fellowship</span>
                </div>
                <p className="text-sm text-muted-foreground">Open analyst roles, volunteering cohorts, and field envoy gigs.</p>
              </Link>

              <Link href="/faq" className="group space-y-1.5">
                <div className="text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  Frequently Asked Questions
                </div>
                <p className="text-sm text-muted-foreground">Commissioning timelines, NDA terms, and data licensing.</p>
              </Link>

              <Link href="/contact" className="group space-y-1.5">
                <div className="text-[15px] font-semibold text-foreground group-hover:text-[#004B87]">
                  Contact Advisory Desk
                </div>
                <p className="text-sm text-muted-foreground">Direct Nairobi HQ phone, WhatsApp, and scoping brief intake.</p>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 4. MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border px-5 py-6 space-y-6 max-h-[82vh] overflow-y-auto">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Insights &amp; Platform
            </p>
            <div className="grid grid-cols-1 gap-2 text-[15px] font-medium">
              <Link href="/insights" className="py-1.5 text-foreground hover:text-[#004B87]">Insights Hub</Link>
              <Link href="/blogs" className="py-1.5 text-foreground hover:text-[#004B87]">Editorial Blogs &amp; Essays</Link>
              <Link href="/reports" className="py-1.5 text-foreground hover:text-[#004B87]">Research Reports</Link>
              <Link href="/research-briefs" className="py-1.5 text-foreground hover:text-[#004B87]">Methodology Blueprints</Link>
              <Link href="/polls" className="py-1.5 text-foreground hover:text-[#004B87]">Stratum Polls</Link>
              <Link href="/marketplace" className="py-1.5 text-foreground hover:text-[#004B87]">Marketplace</Link>
            </div>
          </div>

          <div className="border-t border-border pt-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Capabilities &amp; Institution
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <Link href="/portfolio" className="py-1.5 text-foreground hover:text-[#004B87]">Portfolio Pillars</Link>
              <Link href="/services" className="py-1.5 text-foreground hover:text-[#004B87]">Core Services</Link>
              <Link href="/industries" className="py-1.5 text-foreground hover:text-[#004B87]">Industries</Link>
              <Link href="/how-we-work" className="py-1.5 text-foreground hover:text-[#004B87]">How We Work</Link>
              <Link href="/about" className="py-1.5 text-foreground hover:text-[#004B87]">About Stratum</Link>
              <Link href="/careers" className="py-1.5 text-foreground hover:text-[#004B87]">Careers &amp; Fellowship</Link>
            </div>
          </div>

          <div className="border-t border-border pt-5 flex flex-col gap-3">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#002B49] text-white text-sm font-semibold"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact?cta=PORTAL_ACCESS"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm font-medium"
            >
              <UserCircle2 className="size-4 text-[#004B87]" />
              <span>Portal Sign In</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
