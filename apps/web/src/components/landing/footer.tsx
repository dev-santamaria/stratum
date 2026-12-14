"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StratumLogo } from "../brand/stratum-logo";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().length > 3) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="w-full bg-[#002B49] text-slate-200 border-t border-[#12466E]">
      {/* 1. Executive Dispatch Bar */}
      <div className="bg-[#041D33] border-b border-[#12466E]">
        <div className="institutional-container py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#22C55E]">
              Stratum Executive Dispatch
            </span>
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Receive field analysis, open polling waves, and newly released sector dossiers.
            </h3>
          </div>

          <form
            onSubmit={handleDispatchSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter work email address"
              aria-label="Work email address"
              className="px-4 py-2.5 bg-[#002B49] border border-[#1E537C] text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-300 w-full sm:w-72"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#002B49] hover:bg-slate-100 text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <span>Subscribe</span>
              <ArrowRight className="size-4" />
            </button>
            {subscribed && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#22C55E] font-medium">
                <CheckCircle2 className="size-4" />
                <span>Recorded</span>
              </span>
            )}
          </form>
        </div>
      </div>

      {/* 2. Four-Column Institutional Directory */}
      <div className="institutional-container py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Institutional Identity & Nairobi HQ */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Stratum Research Ltd">
              <StratumLogo format="lockup" size="sm" variant="dark" showSubtitle />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Stratum Research Ltd helps businesses, investors, brands and strategic partners understand markets, identify opportunities and execute growth strategies across Africa and emerging markets.
            </p>
            <div className="space-y-2.5 text-sm text-slate-300 pt-1">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-4 text-[#22C55E] shrink-0" />
                <span>Nairobi, Kenya</span>
              </div>
              <a
                href="mailto:info@stratumresearchltd.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="size-4 text-sky-300 shrink-0" />
                <span>info@stratumresearchltd.com</span>
              </a>
              <div className="flex items-center gap-3">
                <a
                  href="tel:+254721154382"
                  aria-label="Call +254 721 154382"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="size-4 text-sky-300 shrink-0" />
                  <span className="font-mono text-xs">+254 721 154382</span>
                </a>
                <a
                  href="https://wa.me/254721154382"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="WhatsApp"
                  className="inline-flex items-center justify-center p-1.5 bg-white/10 hover:bg-[#167D3C] text-[#22C55E] hover:text-white rounded-[2px] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                    aria-hidden="true"
                  >
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.88 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Insights & Research */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Research &amp; Insights
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/insights" className="text-slate-300 hover:text-white transition-colors">
                  Insights Hub
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-slate-300 hover:text-white transition-colors">
                  Editorial Essays &amp; Blogs
                </Link>
              </li>
              <li>
                <Link href="/reports" className="text-slate-300 hover:text-white transition-colors">
                  Research Reports &amp; Dossiers
                </Link>
              </li>
              <li>
                <Link href="/research-briefs" className="text-slate-300 hover:text-white transition-colors">
                  Methodology Blueprints
                </Link>
              </li>
              <li>
                <Link href="/polls" className="text-slate-300 hover:text-white transition-colors">
                  Stratum Polls
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Capabilities & Platform */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Capabilities &amp; Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/portfolio" className="text-slate-300 hover:text-white transition-colors">
                  Our Work (Sample Briefs)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-slate-300 hover:text-white transition-colors">
                  Tailored Research Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-slate-300 hover:text-white transition-colors">
                  Industry Sector Practices
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="text-slate-300 hover:text-white transition-colors">
                  How We Work
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Institution & Engagement */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Institution
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white transition-colors">
                  About Stratum
                </Link>
              </li>
              <li>
                <Link href="/why-stratum" className="text-slate-300 hover:text-white transition-colors">
                  Why Stratum
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-slate-300 hover:text-white transition-colors">
                  Careers &amp; Fellowship
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact?cta=COMMISSION_RESEARCH"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#167D3C] hover:bg-[#1B9447] text-white text-xs font-semibold transition-colors"
              >
                <span>Commission a Study</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Governance & Legal Bar */}
      <div className="bg-[#061829] border-t border-[#12466E]">
        <div className="institutional-container py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>&copy; {new Date().getFullYear()} Stratum Research Ltd. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="size-3.5 text-[#22C55E]" />
              <span>Research Integrity &bull; Data Privacy &bull; Client Confidentiality</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Engagement
            </Link>
            <Link href="/eula" className="hover:text-white transition-colors">
              Data &amp; EULA
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
