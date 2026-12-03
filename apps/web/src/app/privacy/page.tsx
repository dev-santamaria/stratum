import React from "react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { Mail } from "lucide-react";

export const metadata = {
  title: "Privacy Policy & Data Governance — Stratum Research Ltd",
  description:
    "Stratum Research Ltd Privacy Policy detailing our commitment to data protection, respondent privacy, and ethical information handling.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="paper"
        editorialSerif
        breadcrumbs={[{ label: "Legal & Governance" }, { label: "Privacy Policy" }]}
        eyebrow="Data Privacy & Protection"
        title="Privacy Policy & Data Sovereignty"
        description="Effective across Stratum Research Ltd's research panels, field surveys, public polls, marketplace, and client advisory desks."
      />

      <main className="flex-1 py-14 sm:py-20 border-b border-border">
        <div className="institutional-container">
          <div className="max-w-4xl space-y-10 text-[15px] leading-relaxed text-muted-foreground">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">1. Commitment to Data Sovereignty &amp; Ethics</h2>
              <p>
                Stratum Research Ltd (&quot;Stratum&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), headquartered in Westlands, Nairobi, Kenya, operates market research, polling, digital commerce, and business intermediation services. We are committed to protecting the privacy, dignity, and legal rights of survey respondents, field fellows, marketplace users, and institutional clients.
              </p>
              <p>
                Our data processing practices are guided by applicable national and international data protection laws and recognized research ethics principles—prioritizing informed consent, data minimization, and secure handling across all engagements.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">2. Categories of Information We Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    Survey &amp; Poll Participation
                  </h3>
                  <p className="text-sm">
                    Demographic brackets, consumer sentiment, and qualitative interview responses captured strictly under prior documented informed consent.
                  </p>
                </div>
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    Retail &amp; Market Audits
                  </h3>
                  <p className="text-sm">
                    Aggregated shelf availability, pricing observations, and distribution trends. Individual shop owners or neighborhood kiosks are anonymized in client reporting.
                  </p>
                </div>
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    Client &amp; Deal Room Inquiries
                  </h3>
                  <p className="text-sm">
                    Corporate names, work emails, project briefs, and partner scoping details submitted through our advisory desk under confidentiality protections.
                  </p>
                </div>
                <div className="p-6 border border-border bg-card space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    Field Verification Metadata
                  </h3>
                  <p className="text-sm">
                    GPS geofence checkpoints used exclusively for quality assurance to confirm fieldwork occurred within designated study boundaries. Precise coordinates are stripped before reporting.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">3. Legal Basis for Processing</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-foreground">Explicit Informed Consent:</strong> Survey respondents and poll participants opt in transparently with clear disclosure of study purpose and withdrawal rights.</li>
                <li><strong className="text-foreground">Contractual Performance:</strong> Processing required to deliver commissioned research, marketplace orders, or advisory engagements.</li>
                <li><strong className="text-foreground">Legitimate Research Interest:</strong> Aggregated, de-identified market and public-interest analysis.</li>
                <li><strong className="text-foreground">Statutory Compliance:</strong> Fulfilling applicable regulatory, tax, and data protection obligations.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">4. Anonymization &amp; Security Controls</h2>
              <p>
                Personal identifiers collected for quality verification or honoraria disbursement are separated from analytical datasets. Access to raw research records is governed by role-based access control (RBAC), encrypted transport, and audit logging.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">5. Your Rights as a Data Subject</h2>
              <p>
                Under applicable data protection laws, individuals may request access to personal data held about them, request correction of inaccurate records, withdraw consent and request erasure, or raise a concern directly with our privacy desk or their relevant data protection authority.
              </p>
            </section>

            <section className="p-7 border border-border border-t-[3px] border-t-[#002B49] bg-[#F4F7FA] dark:bg-card space-y-3">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Mail className="size-4.5 text-[#004B87]" />
                <span>Contact the Stratum Data Protection Desk</span>
              </h2>
              <p className="text-sm">
                For privacy inquiries, data subject requests, or bilateral NDA verification:
              </p>
              <div className="font-mono text-xs text-foreground space-y-1.5 bg-background p-4 border border-border">
                <div>Email: <a href="mailto:privacy@stratumresearchltd.com" className="text-[#004B87] hover:underline">privacy@stratumresearchltd.com</a></div>
                <div>General Desk: <a href="mailto:info@stratumresearchltd.com" className="text-[#004B87] hover:underline">info@stratumresearchltd.com</a></div>
                <div>Headquarters: Delta Corner Tower, Westlands, Nairobi, Kenya</div>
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
