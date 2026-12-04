"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { ConsultationForm } from "@/components/landing/consultation-form";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function ContactPage() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#061E34] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="paper"
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="Tell us what you're trying to decide."
        description="Share a little about your project. We'll use it to shape the first conversation."
      />

      {/* Clean Two-Column Contact Layout (Exact PDF Page 8 Pattern) */}
      <main className="flex-1 py-14 sm:py-20 bg-background border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Frictionless 3-Field Form (7 cols) */}
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

            {/* Right: Direct Channels + What Happens Next (5 cols) */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="border border-border border-t-[3px] border-t-[#167D3C] bg-[#F4F7FA] dark:bg-card p-7 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#167D3C]">
                    Prefer to talk directly?
                  </span>
                  <h2 className="text-2xl font-bold text-[#061E34] dark:text-white">
                    Nairobi advisory desk
                  </h2>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2 p-3.5 bg-background border border-border">
                    <a
                      href="mailto:info@stratumresearchltd.com"
                      className="inline-flex items-center gap-2 font-semibold text-[#167D3C] hover:underline truncate"
                    >
                      <Mail className="size-4 shrink-0" />
                      <span className="truncate">info@stratumresearchltd.com</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy("info@stratumresearchltd.com", "email")}
                      className="text-xs font-mono text-muted-foreground hover:text-foreground inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copied === "email" ? <Check className="size-3.5 text-[#167D3C]" /> : <Copy className="size-3.5" />}
                      <span>{copied === "email" ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-3.5 bg-background border border-border">
                    <a
                      href="https://wa.me/254721154382"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-[#167D3C] hover:underline"
                    >
                      <MessageSquare className="size-4 shrink-0" />
                      <span>WhatsApp: +254 721 154 382</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy("+254 721 154 382", "phone")}
                      className="text-xs font-mono text-muted-foreground hover:text-foreground inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copied === "phone" ? <Check className="size-3.5 text-[#167D3C]" /> : <Copy className="size-3.5" />}
                      <span>{copied === "phone" ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href="tel:+254721154382"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[2px] bg-[#061E34] hover:bg-[#0D3254] text-white text-xs font-semibold transition-colors"
                    >
                      <Phone className="size-3.5" />
                      <span>Call Desk</span>
                    </a>
                    <a
                      href="https://wa.me/254721154382"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageSquare className="size-3.5" />
                      <span>Open WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-border space-y-2">
                  <h3 className="text-base font-bold text-[#061E34] dark:text-white">
                    What happens next
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We review your question, clarify the scope with you, and outline what a study could cover.
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="size-4 text-[#004B87] shrink-0" />
                  <span>Operations base: Nairobi, Kenya (Remote-first advisory &amp; local fieldwork)</span>
                </div>
              </div>

              <div className="border border-border bg-card p-5 flex items-center justify-between gap-4">
                <div className="text-sm">
                  <div className="font-semibold text-foreground">Want to see how a deliverable is structured?</div>
                  <div className="text-xs text-muted-foreground">Inspect our illustrative sample brief before reaching out.</div>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#004B87] hover:underline shrink-0"
                >
                  <span>Our Work</span>
                  <ArrowRight className="size-3.5" />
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
