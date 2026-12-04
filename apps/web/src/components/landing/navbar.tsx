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
  BarChart3,
  Vote,
  Building2,
  Briefcase,
  HelpCircle,
  Compass,
  Mail,
  Phone,
} from "lucide-react";

type DropdownKey = "insights" | "about" | null;

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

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

  const toggleMenu = (key: DropdownKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const isServicesActive = pathname.startsWith("/services") || pathname.startsWith("/industries") || pathname.startsWith("/solutions");
  const isWorkActive = pathname.startsWith("/portfolio");
  const isMethodActive = pathname.startsWith("/how-we-work");
  const isInsightsActive = ["/insights", "/blogs", "/research-briefs", "/reports", "/polls"].some((p) =>
    pathname.startsWith(p)
  );
  const isMarketplaceActive = pathname.startsWith("/marketplace");
  const isAboutActive = ["/about", "/why-stratum", "/careers", "/faq"].some((p) =>
    pathname.startsWith(p)
  );
  const isContactActive = pathname.startsWith("/contact");

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-[#E5EDF5] dark:bg-[#091D30] border-b-2 border-[#C2D2E2] dark:border-[#183857] shadow-xs transition-colors"
    >
      {/* 1. Compact Midnight Navy Institutional Utility Strip */}
      <div className="hidden md:block w-full bg-[#061E34] text-slate-200 border-b border-[#113557]">
        <div className="institutional-container h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white tracking-wide">
              STRATUM RESEARCH LTD
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">
              Nairobi, Kenya &bull; Market Intelligence, Strategic Research &amp; Business Intermediation
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+254721154382"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Phone className="size-3 text-[#22C55E]" />
              <span>+254 721 154 382</span>
            </a>
            <a
              href="mailto:info@stratumresearchltd.com"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="size-3 text-sky-300" />
              <span>info@stratumresearchltd.com</span>
            </a>
            <Link
              href="/contact?cta=PORTAL_ACCESS"
              className="inline-flex items-center gap-1.5 text-white font-medium hover:text-sky-200 transition-colors"
            >
              <UserCircle2 className="size-3.5 text-[#22C55E]" />
              <span>Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Prominent Main Navigation Bar (Distinct Darker Slate Shade vs Main Page) */}
      <div className="institutional-container h-[76px] flex items-center justify-between gap-4">
        {/* Prominent Brand Lockup */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="Stratum Research Ltd Homepage"
        >
          <StratumLogo format="lockup" size="sm" showSubtitle />
        </Link>

        {/* Clean Primary Navigation (Matching Director Concept + Direct Contact Link) */}
        <nav aria-label="Primary" className="hidden xl:flex items-center gap-1">
          <Link
            href="/services"
            className={`px-3 py-2 text-[14px] font-semibold transition-colors ${
              isServicesActive
                ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
            }`}
          >
            Services
          </Link>

          <Link
            href="/portfolio"
            className={`px-3 py-2 text-[14px] font-semibold transition-colors ${
              isWorkActive
                ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
            }`}
          >
            Our Work
          </Link>

          <Link
            href="/how-we-work"
            className={`px-3 py-2 text-[14px] font-semibold transition-colors ${
              isMethodActive
                ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
            }`}
          >
            How We Work
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu("insights")}
              aria-expanded={openMenu === "insights"}
              className={`inline-flex items-center gap-1 px-3 py-2 text-[14px] font-semibold transition-colors cursor-pointer ${
                openMenu === "insights" || isInsightsActive
                  ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                  : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
              }`}
            >
              <span>Insights</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  openMenu === "insights" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "insights" && (
              <div className="absolute left-0 top-full mt-2 w-72 bg-background border border-border border-t-[3px] border-t-[#061E34] shadow-xl py-2 z-50">
                <Link
                  href="/insights"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <Compass className="size-4 text-[#004B87] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Insights Overview</div>
                    <div className="text-xs text-muted-foreground">Practical notes on African markets</div>
                  </div>
                </Link>
                <Link
                  href="/blogs"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <BookOpen className="size-4 text-[#004B87] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Editorial Blogs</div>
                    <div className="text-xs text-muted-foreground">Full-length field notes &amp; essays</div>
                  </div>
                </Link>
                <Link
                  href="/research-briefs"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <FileText className="size-4 text-[#167D3C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Research Briefs</div>
                    <div className="text-xs text-muted-foreground">Concise topic teasers &amp; request desk</div>
                  </div>
                </Link>
                <Link
                  href="/reports"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <BarChart3 className="size-4 text-[#004B87] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Research Reports</div>
                    <div className="text-xs text-muted-foreground">Custom &amp; sector study scopes</div>
                  </div>
                </Link>
                <Link
                  href="/polls"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <Vote className="size-4 text-[#167D3C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Stratum Polls</div>
                    <div className="text-xs text-muted-foreground">How polling works &amp; sample polls</div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/marketplace"
            className={`px-3 py-2 text-[14px] font-semibold transition-colors ${
              isMarketplaceActive
                ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
            }`}
          >
            Marketplace
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu("about")}
              aria-expanded={openMenu === "about"}
              className={`inline-flex items-center gap-1 px-3 py-2 text-[14px] font-semibold transition-colors cursor-pointer ${
                openMenu === "about" || isAboutActive
                  ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                  : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  openMenu === "about" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "about" && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-background border border-border border-t-[3px] border-t-[#061E34] shadow-xl py-2 z-50">
                <Link
                  href="/about"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <Building2 className="size-4 text-[#004B87] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">About Stratum</div>
                    <div className="text-xs text-muted-foreground">Who we are &amp; leadership team</div>
                  </div>
                </Link>
                <Link
                  href="/why-stratum"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <Compass className="size-4 text-[#167D3C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Why Stratum</div>
                    <div className="text-xs text-muted-foreground">How we differ from agencies</div>
                  </div>
                </Link>
                <Link
                  href="/careers"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <Briefcase className="size-4 text-[#004B87] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Careers &amp; Fellowship</div>
                    <div className="text-xs text-muted-foreground">Remote roles, gigs &amp; volunteering</div>
                  </div>
                </Link>
                <Link
                  href="/faq"
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors"
                >
                  <HelpCircle className="size-4 text-[#004B87] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">FAQ</div>
                    <div className="text-xs text-muted-foreground">Common engagement questions</div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={`px-3 py-2 text-[14px] font-semibold transition-colors ${
              isContactActive
                ? "text-[#061E34] dark:text-white border-b-2 border-[#167D3C]"
                : "text-[#1E3A56] dark:text-slate-200 hover:text-[#061E34] dark:hover:text-white"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact?cta=COMMISSION_RESEARCH"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors shadow-xs"
          >
            <span>Commission a Study</span>
            <ArrowRight className="size-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center p-2 border border-[#B9CBE0] dark:border-border bg-background/80 text-foreground hover:bg-background transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* 3. Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-background border-t border-border px-5 py-6 space-y-6 max-h-[82vh] overflow-y-auto shadow-lg">
          <div className="grid grid-cols-1 gap-1.5 text-[15px] font-semibold">
            <Link href="/services" className="py-2 text-foreground hover:text-[#004B87] border-b border-border/60">
              Services
            </Link>
            <Link href="/portfolio" className="py-2 text-foreground hover:text-[#004B87] border-b border-border/60">
              Our Work (Sample Briefs)
            </Link>
            <Link href="/how-we-work" className="py-2 text-foreground hover:text-[#004B87] border-b border-border/60">
              How We Work
            </Link>
            <Link href="/insights" className="py-2 text-foreground hover:text-[#004B87] border-b border-border/60">
              Insights
            </Link>
            <Link href="/marketplace" className="py-2 text-foreground hover:text-[#004B87] border-b border-border/60">
              Marketplace
            </Link>
            <Link href="/about" className="py-2 text-foreground hover:text-[#004B87] border-b border-border/60">
              About Stratum
            </Link>
            <Link href="/contact" className="py-2 text-[#167D3C] hover:underline">
              Contact Us
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground pt-1">
            <Link href="/blogs" className="py-1 hover:text-[#004B87]">Editorial Blogs</Link>
            <Link href="/research-briefs" className="py-1 hover:text-[#004B87]">Research Briefs</Link>
            <Link href="/reports" className="py-1 hover:text-[#004B87]">Research Reports</Link>
            <Link href="/polls" className="py-1 hover:text-[#004B87]">Stratum Polls</Link>
            <Link href="/careers" className="py-1 hover:text-[#004B87]">Careers</Link>
            <Link href="/faq" className="py-1 hover:text-[#004B87]">FAQ</Link>
          </div>

          <div className="pt-3 border-t border-border flex flex-col gap-2.5">
            <Link
              href="/contact?cta=COMMISSION_RESEARCH"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold"
            >
              <span>Commission a Study</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="https://wa.me/254721154382"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] border border-border text-sm font-medium text-foreground"
            >
              <span>WhatsApp: +254 721 154 382</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
