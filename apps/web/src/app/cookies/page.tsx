"use client";

import React from "react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { ShieldCheck, Sliders } from "lucide-react";

export default function CookiePolicyPage() {
  const openPreferences = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-cookie-settings"));
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="paper"
        editorialSerif
        breadcrumbs={[{ label: "Legal & Governance" }, { label: "Cookie Policy" }]}
        eyebrow="Data Governance & Privacy"
        title="Cookie Policy & Telemetry Governance"
        description="Explains how Stratum Research Ltd uses essential cookies, local browser storage, and optional site preferences across our web platform."
        actions={
          <button
            type="button"
            onClick={openPreferences}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <Sliders className="size-4" />
            <span>Open Cookie Preference Center</span>
          </button>
        }
      />

      <section className="py-14 sm:py-20 border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="p-6 border border-border bg-card space-y-3">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#004B87]">
                  Policy Navigation
                </h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  <li><a href="#what-are-cookies" className="hover:text-[#004B87] transition-colors">1. What Are Cookies &amp; Local Storage?</a></li>
                  <li><a href="#how-stratum-uses" className="hover:text-[#004B87] transition-colors">2. Data Minimization Principles</a></li>
                  <li><a href="#cookie-categories" className="hover:text-[#004B87] transition-colors">3. Cookie Classification</a></li>
                  <li><a href="#managing-cookies" className="hover:text-[#004B87] transition-colors">4. Managing &amp; Revoking Consent</a></li>
                  <li><a href="#contact-dpo" className="hover:text-[#004B87] transition-colors">5. Privacy Desk Contact</a></li>
                </ul>
              </div>

              <div className="p-6 border border-border border-t-[3px] border-t-[#167D3C] bg-[#F4F7FA] dark:bg-card space-y-3">
                <ShieldCheck className="size-5 text-[#167D3C]" />
                <h4 className="text-sm font-semibold text-foreground">Instant Preference Control</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Adjust or withdraw consent for optional analytics cookies at any time.
                </p>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="w-full py-2.5 px-4 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Adjust Preferences
                </button>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-10 text-[15px] text-muted-foreground leading-relaxed">
              <div id="what-are-cookies" className="space-y-3 scroll-mt-28">
                <h2 className="text-xl font-semibold text-foreground">1. What Are Cookies and Local Storage?</h2>
                <p>
                  Cookies are small text files stored in your browser to preserve authentication sessions, protect form submissions against CSRF attacks, and remember user preferences. We also use browser <code className="font-mono text-xs bg-muted px-1.5 py-0.5 text-foreground">localStorage</code> to store explicit consent choices and light/dark appearance preferences locally on your device.
                </p>
              </div>

              <div id="how-stratum-uses" className="space-y-3 scroll-mt-28">
                <h2 className="text-xl font-semibold text-foreground">2. Data Minimization Principles</h2>
                <ul className="list-disc pl-6 space-y-2 text-foreground/90">
                  <li>We never sell visitor or client data to third-party ad brokers.</li>
                  <li>We do not embed invasive cross-site behavioral advertising trackers.</li>
                  <li>Research panel records are stored separately from public website cookies.</li>
                </ul>
              </div>

              <div id="cookie-categories" className="space-y-6 scroll-mt-28">
                <h2 className="text-xl font-semibold text-foreground">3. Cookie Classification</h2>

                <div className="overflow-x-auto border border-border bg-card">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F4F7FA] dark:bg-muted/40 border-b border-border text-xs font-mono text-muted-foreground uppercase">
                      <tr>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Identifier</th>
                        <th className="p-3.5">Purpose</th>
                        <th className="p-3.5">Retention</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                      <tr>
                        <td className="p-3.5 font-semibold text-[#167D3C]">Essential</td>
                        <td className="p-3.5 font-mono text-xs text-foreground">stratum_session</td>
                        <td className="p-3.5">Authenticated portal &amp; session security</td>
                        <td className="p-3.5 font-mono text-xs">Session</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-[#167D3C]">Essential</td>
                        <td className="p-3.5 font-mono text-xs text-foreground">stratum_cookie_preferences_v1</td>
                        <td className="p-3.5">Records your cookie consent settings locally</td>
                        <td className="p-3.5 font-mono text-xs">12 Months</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-[#004B87]">Optional</td>
                        <td className="p-3.5 font-mono text-xs text-foreground">_stratum_perf_metrics</td>
                        <td className="p-3.5">Aggregated page performance diagnostics</td>
                        <td className="p-3.5 font-mono text-xs">30 Days</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="managing-cookies" className="space-y-3 scroll-mt-28">
                <h2 className="text-xl font-semibold text-foreground">4. Managing &amp; Revoking Consent</h2>
                <p>
                  You can update optional cookie preferences at any time via our preference center or through your browser&apos;s privacy settings. Disabling strictly necessary cookies may affect portal login and form security.
                </p>
              </div>

              <div id="contact-dpo" className="space-y-3 scroll-mt-28 border-t border-border pt-6">
                <h2 className="text-xl font-semibold text-foreground">5. Contact Our Data Governance Desk</h2>
                <div className="p-5 border border-border bg-[#F4F7FA] dark:bg-card space-y-1.5 text-xs font-mono text-foreground">
                  <p className="font-semibold">Stratum Research Ltd &mdash; Data Governance Desk</p>
                  <p>Email: <a href="mailto:privacy@stratumresearchltd.com" className="text-[#004B87] hover:underline">privacy@stratumresearchltd.com</a></p>
                  <p>General Inquiries: <a href="mailto:info@stratumresearchltd.com" className="text-[#004B87] hover:underline">info@stratumresearchltd.com</a></p>
                  <p className="text-muted-foreground">Delta Corner Tower, Westlands, Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
