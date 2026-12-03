import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import { CareersWorkspace } from "@/components/careers/careers-workspace";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Globe2,
  Handshake,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Careers, Remote Roles & Fellowship — Stratum Research Ltd",
  description:
    "Explore remote/online research roles, field volunteering fellowships, and project gigs with Stratum Research Ltd. Apply online and upload your particulars.",
};

const LIFE_AT_STRATUM = [
  {
    index: "01",
    title: "Remote-First Flexibility",
    icon: Globe2,
    description:
      "Online analysts, moderators, engineers, and fellows collaborate digitally without needing to report to a physical office every day.",
  },
  {
    index: "02",
    title: "Learn & Grow Continuously",
    icon: Sparkles,
    description:
      "Structured mentorship, exposure to real client research questions, and practical training in modern survey and data tools.",
  },
  {
    index: "03",
    title: "Multidisciplinary Teams",
    icon: Users2,
    description:
      "Work alongside quantitative analysts, qualitative moderators, field leads, software builders, and commercial advisors.",
  },
  {
    index: "04",
    title: "Empirical Craft",
    icon: TrendingUp,
    description:
      "Develop disciplined skills in questionnaire design, sampling logic, qualitative synthesis, and executive reporting.",
  },
  {
    index: "05",
    title: "Real Markets & Communities",
    icon: Handshake,
    description:
      "Engage with real consumers, merchants, and entrepreneurs across Kenya and East Africa to surface honest insights.",
  },
  {
    index: "06",
    title: "Meaningful Impact",
    icon: Award,
    description:
      "Produce independent evidence that helps growing enterprises and institutions make well-grounded strategic decisions.",
  },
];

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-executive.jpg"
        breadcrumbs={[{ label: "Institution" }, { label: "Careers & Fellowship" }]}
        eyebrow="Careers, Online Roles & Field Fellowship"
        title="Curiosity Drives Better Questions. Better Questions Drive Better Insights."
        description="Join a remote-first community of researchers, online analysts, field fellows, and builders based out of Nairobi, Kenya—helping organisations understand real markets."
        actions={
          <>
            <a
              href="#vacancies"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <Briefcase className="size-4" />
              <span>Browse Open Roles</span>
            </a>
            <a
              href="#volunteering"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <span>Fellowship &amp; Gigs</span>
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-medium transition-colors"
            >
              <Lock className="size-4 text-sky-200" />
              <span>Staff &amp; Fellow Portal</span>
            </Link>
          </>
        }
        aside={
          <div className="bg-white/5 border border-white/15 p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-sky-200">
              <Building2 className="size-4 text-[#22C55E]" />
              <span>How We Work</span>
            </div>
            <dl className="space-y-3 text-sm border-t border-white/15 pt-4">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Operations Base</dt>
                <dd className="text-white font-medium text-right">Nairobi, Kenya</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Work Style</dt>
                <dd className="text-white font-medium text-right">Remote-First &amp; Field</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Application Rule</dt>
                <dd className="text-white font-medium text-right">1 Entry Per Role</dd>
              </div>
            </dl>
          </div>
        }
      />

      {/* Interactive Talent Pathways, Filters, Vacancies & Application Upload Modal */}
      <CareersWorkspace />

      {/* Life at Stratum */}
      <section id="life-at-stratum" className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40 scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Culture &amp; Growth
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Life at Stratum
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              We value clarity, curiosity, and high ownership—giving remote contributors and field teams the autonomy and structure to produce rigorous work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIFE_AT_STRATUM.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 border border-border bg-background space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="size-10 bg-[#002B49]/8 dark:bg-primary/15 text-[#002B49] dark:text-sky-300 flex items-center justify-center">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards Strip */}
      <section className="py-14 bg-background border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-6 border border-border bg-card">
              <ShieldCheck className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Ethical Research Standards</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All staff, remote fellows, and field contributors uphold informed consent, respondent privacy, and honest reporting.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 border border-border bg-card">
              <Lock className="size-5 text-[#004B87] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Dedicated Internal Portal</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Onboarded team members collaborate online inside the Stratum Portal for research drafting, messaging, and project milestones.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 border border-border bg-card">
              <Building2 className="size-5 text-[#002B49] dark:text-sky-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Merit-Based Progression</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Growth across fellowships, project gigs, and permanent roles is driven by verified quality, integrity, and initiative.
                </p>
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
