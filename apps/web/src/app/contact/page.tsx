"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { ConsultationForm } from "@/components/landing/consultation-form";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  Clock,
  Mail,
  ShieldCheck,
  ArrowRight,
  MapPin,
  MessageSquare,
  Copy,
  Check,
  Phone,
  HelpCircle,
  Briefcase,
} from "lucide-react";

const INTAKE_STEPS = [
  {
    step: "01",
    title: "Desk Review",
    description: "Our Nairobi team reviews your objectives, target market, and timeline to route your inquiry to the right practice lead.",
  },
  {
    step: "02",
    title: "Scoping Call",
    description: "We hold a focused discovery call to clarify research questions, sample scope, or commercial partnership needs.",
  },
  {
    step: "03",
    title: "Tailored Proposal",
    description: "You receive a clear methodology outline, indicative timeline, and transparent engagement terms with no obligation.",
  },
];

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-nairobi-skyline.jpg"
        breadcrumbs={[{ label: "Contact Us" }]}
        eyebrow="Nairobi, Kenya • Client Advisory Desk"
        title="Start a Conversation With Stratum"
        description="Commission a market study, discuss business intermediation, apply to sell on Stratum Marketplace, or connect directly with our team based in Nairobi, Kenya."
        actions={
          <>
            <a
              href="#consultation-intake"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Send a Brief</span>
              <ArrowRight className="size-4" />
            </a>
            <a
              href="tel:+254721154382"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <Phone className="size-4 text-[#22C55E]" />
              <span>+254 721 154382</span>
            </a>
            <a
              href="https://wa.me/254721154382"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <MessageSquare className="size-4 text-sky-200" />
              <span>WhatsApp Desk</span>
            </a>
          </>
        }
      />

      {/* Direct Contact Channels Strip (Clean 3-Column Architecture) */}
      <section className="py-10 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Channel 1: Phone & WhatsApp */}
            <div className="bg-background border border-border border-t-[3px] border-t-[#002B49] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#004B87]">
                    Telephone &amp; WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("+254 721 154382", "phone")}
                    className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-[#004B87] cursor-pointer"
                  >
                    {copiedPhone ? <Check className="size-3.5 text-[#167D3C]" /> : <Copy className="size-3.5" />}
                    <span>{copiedPhone ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <div className="text-lg font-semibold font-mono text-foreground">
                  +254 721 154382
                </div>
                <p className="text-sm text-muted-foreground">
                  Direct line for client scoping, media inquiries, and marketplace support.
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-2 border-t border-border">
                <a
                  href="tel:+254721154382"
                  className="flex-1 text-center py-2 px-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-xs font-semibold transition-colors"
                >
                  Call Desk
                </a>
                <a
                  href="https://wa.me/254721154382"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2 px-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-xs font-semibold transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Channel 2: Email Desk */}
            <div className="bg-background border border-border border-t-[3px] border-t-[#004B87] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#004B87]">
                    Email Correspondence
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("info@stratumresearchltd.com", "email")}
                    className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-[#004B87] cursor-pointer"
                  >
                    {copiedEmail ? <Check className="size-3.5 text-[#167D3C]" /> : <Copy className="size-3.5" />}
                    <span>{copiedEmail ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <a
                  href="mailto:info@stratumresearchltd.com"
                  className="text-base sm:text-lg font-semibold font-mono text-foreground hover:text-[#004B87] transition-colors block break-all"
                >
                  info@stratumresearchltd.com
                </a>
                <p className="text-sm text-muted-foreground">
                  Send RFPs, research briefs, or vendor applications directly to our inbox.
                </p>
              </div>
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Careers &amp; Fellowship:</span>
                <a href="mailto:careers@stratumresearchltd.com" className="font-mono font-semibold text-[#004B87] hover:underline">
                  careers@stratumresearchltd.com
                </a>
              </div>
            </div>

            {/* Channel 3: Operations Base */}
            <div className="bg-background border border-border border-t-[3px] border-t-[#167D3C] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#167D3C] block">
                  Operations Base
                </span>
                <div className="text-lg font-semibold text-foreground">
                  Nairobi, Kenya
                </div>
                <p className="text-sm text-muted-foreground">
                  Remote-first advisory &amp; field operations across Kenya and East Africa. Virtual consultations available globally.
                </p>
              </div>
              <div className="pt-2 border-t border-border flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <Clock className="size-3.5 text-[#167D3C] shrink-0" />
                <span>Mon &ndash; Fri &middot; 08:00 &ndash; 18:00 EAT (UTC+3)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Intake Workspace: Form (8 cols) + Process & Guidance (4 cols) */}
      <main id="consultation-intake" className="flex-1 py-16 sm:py-24 border-b border-border bg-background scroll-mt-24">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Primary Consultation Form — NO double card wrapper */}
            <div className="lg:col-span-8">
              <ConsultationForm />
            </div>

            {/* Right Rail: What Happens Next & Helpful Links */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="border border-border bg-[#F4F7FA] dark:bg-card p-6 sm:p-7 space-y-6">
                <div className="space-y-1 border-b border-border pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                    Engagement Process
                  </span>
                  <h2 className="text-lg font-semibold text-foreground">
                    What Happens After You Reach Out
                  </h2>
                </div>

                <ol className="space-y-5">
                  {INTAKE_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="font-mono text-xs font-semibold text-white bg-[#002B49] px-2 py-1 shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Confidentiality Note */}
              <div className="border border-border bg-card p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <ShieldCheck className="size-4.5 text-[#167D3C]" />
                  <span>Client Confidentiality</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All project inquiries, commercial concepts, and partner briefs are handled in strict confidence. Formal non-disclosure agreements are available upon request prior to detailed scoping.
                </p>
              </div>

              {/* Quick Navigation Links */}
              <div className="border border-border bg-card divide-y divide-border">
                <Link
                  href="/faq"
                  className="flex items-center justify-between gap-3 p-5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="size-4.5 text-[#004B87]" />
                    <div>
                      <div className="text-sm font-semibold text-foreground group-hover:text-[#004B87]">
                        Frequently Asked Questions
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Timelines, deliverables &amp; scoping details
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground group-hover:text-[#004B87]" />
                </Link>

                <Link
                  href="/careers"
                  className="flex items-center justify-between gap-3 p-5 hover:bg-[#F4F7FA] dark:hover:bg-muted/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Briefcase className="size-4.5 text-[#167D3C]" />
                    <div>
                      <div className="text-sm font-semibold text-foreground group-hover:text-[#004B87]">
                        Careers &amp; Field Fellowship
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Volunteering, gigs &amp; research roles
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground group-hover:text-[#004B87]" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
