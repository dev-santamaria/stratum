import React from "react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";

export const metadata = {
  title: "EULA — End User License Agreement | Stratum Research Ltd",
  description:
    "End User License Agreement governing platform access, portal tooling, and digital research licenses provided by Stratum Research Ltd.",
};

export default function EulaPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="paper"
        editorialSerif
        breadcrumbs={[{ label: "Legal & Governance" }, { label: "EULA" }]}
        eyebrow="Software & Platform License"
        title="End User License Agreement (EULA)"
        description="Governs authorized access to the Stratum Research Ltd web platform, internal portals, API endpoints, and licensed digital research products."
      />

      <main className="flex-1 py-14 sm:py-20 border-b border-border">
        <div className="institutional-container">
          <div className="max-w-4xl space-y-10 text-[15px] leading-relaxed text-muted-foreground">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">1. Grant of Limited License</h2>
              <p>
                Subject to these terms and any applicable subscription or engagement agreement, Stratum Research Ltd (&quot;Licensor&quot;) grants authorized users (&quot;Licensee&quot;) a limited, revocable, non-exclusive, non-transferable license to access Stratum&apos;s web platform, portals, and licensed datasets solely for internal organizational evaluation and decision-making.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">2. License Restrictions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">No Automated Scraping</h3>
                  <p className="text-sm">
                    Automated harvesting, bulk scraping, or unauthorized extraction of portal records, datasets, or pricing archives is prohibited.
                  </p>
                </div>
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">No Re-Identification</h3>
                  <p className="text-sm">
                    Users must never attempt to combine anonymized research outputs with external data to re-identify survey respondents or retail merchants.
                  </p>
                </div>
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">No Unauthorized Resale</h3>
                  <p className="text-sm">
                    Syndicated reports and licensed datasets may not be redistributed, sublicensed, or resold outside the licensed organization without written approval.
                  </p>
                </div>
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">Account &amp; Credential Security</h3>
                  <p className="text-sm">
                    Portal credentials and API keys are issued to named authorized users and must not be shared across unauthorized third parties.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">3. Methodological &amp; Availability Disclaimer</h2>
              <p>
                While Stratum applies disciplined field verification, GPS geofencing, and ethical research controls, market conditions in dynamic economies evolve continuously. Software portals and licensed publications are provided &quot;as is&quot; without implied warranties of specific commercial outcomes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">4. Termination</h2>
              <p>
                Stratum may suspend or revoke platform access upon material breach of these restrictions or violation of confidentiality covenants.
              </p>
            </section>

            <section className="p-7 border border-border bg-[#F4F7FA] dark:bg-card space-y-2">
              <h2 className="text-lg font-semibold text-foreground">Platform &amp; Licensing Administration</h2>
              <div className="font-mono text-xs text-foreground bg-background p-4 border border-border">
                Email: <a href="mailto:info@stratumresearchltd.com" className="text-[#004B87] hover:underline">info@stratumresearchltd.com</a> &middot; Stratum Research Ltd, Nairobi, Kenya
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
