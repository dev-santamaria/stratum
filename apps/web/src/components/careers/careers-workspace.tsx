"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Lock,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  TrendingUp,
  Upload,
  Users2,
  X,
  Zap,
  AlertCircle,
} from "lucide-react";

export type WorkMode = "REMOTE_ONLINE" | "FIELD_BASED" | "FLEXIBLE";

export interface CareerRole {
  code: string;
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  workModeLabel: string;
  employmentType: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

const ELEVATION_PATHWAYS = [
  {
    code: "STR-TRK-FELLOW",
    step: "01",
    stage: "Grassroots & Online Intake",
    title: "Research & Field Volunteership Fellowship",
    workModeLabel: "Online & Field Options",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: GraduationCap,
    description:
      "Our entry track for university students, recent graduates, and aspiring researchers. Fellows train online in survey design, digital research coding, and ethical fieldwork—participating remotely or on community assignments.",
    benefits: [
      "100% online onboarding and digital research training available",
      "Hands-on exposure to real market studies and data analysis",
      "Verified Stratum Fellowship reference upon cohort completion",
      "Priority consideration for paid project sprints and staff roles",
    ],
    ctaText: "Apply for Fellowship",
  },
  {
    code: "STR-TRK-GIG",
    step: "02",
    stage: "Paid Sprint Roster",
    title: "On-Demand Project & Online Gig Roster",
    workModeLabel: "Remote & Field Sprints",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Zap,
    description:
      "Vetted contributors join our flexible project roster for commissioned sprints—including online transcription, digital survey QA, telephone interviews, retail audits, and local consumer intercepts with milestone-based pay.",
    benefits: [
      "Milestone-based payment per verified project assignment",
      "Flexible online or local field sprint windows (no daily office commute)",
      "Transparent quality review and direct settlement",
      "Clear progression pathway into long-term practice roles",
    ],
    ctaText: "Join On-Demand Roster",
  },
  {
    code: "STR-TRK-STAFF",
    step: "03",
    stage: "Career Roles",
    title: "Contractual & Full-Time Practice Staff",
    workModeLabel: "Remote-First (Nairobi Base)",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: TrendingUp,
    description:
      "Experienced professionals and high-performing roster members step into core roles as Research Analysts, Field Operations Leads, Qualitative Moderators, Data Engineers, and B2B Associates—operating remotely with coordinated field deployments when needed.",
    benefits: [
      "Remote-first work culture with no rigid physical office reporting",
      "Direct ownership over client research studies and publications",
      "Access to the Stratum internal portal for research drafting & collaboration",
      "Cross-practice growth across Polls, Consulting, Marketplace, and AI",
    ],
    ctaText: "Browse Open Roles",
    scrollTo: "#vacancies",
  },
];

const OPEN_ROLES: CareerRole[] = [
  {
    code: "STR-HR-01",
    title: "Consumer & Market Research Analyst",
    department: "Quantitative & Analytical Practice",
    location: "Nairobi, Kenya (Remote / Online)",
    workMode: "REMOTE_ONLINE",
    workModeLabel: "100% Online / Remote",
    employmentType: "Full-Time / Rolling Intake",
    description:
      "Design digital and field survey questionnaires, clean and validate incoming datasets, and draft clear client-ready analytical memos. This role is fully remote—work online without needing to report to a physical office.",
    responsibilities: [
      "Design structured survey questionnaires and sampling frames",
      "Clean, weight, and analyze quantitative study datasets",
      "Draft executive summaries, charts, and research briefs",
    ],
    requirements: [
      "Background in Statistics, Economics, Social Sciences, or Market Research",
      "Proficiency with spreadsheets, R, Python, or SPSS",
      "Strong written communication and reliable internet connectivity",
    ],
  },
  {
    code: "STR-HR-02",
    title: "Online Qualitative Moderator & Transcript Analyst",
    department: "Qualitative & Behavioral Practice",
    location: "Kenya / East Africa (Remote / Online)",
    workMode: "REMOTE_ONLINE",
    workModeLabel: "100% Online / Remote",
    employmentType: "Contractual / Project Roster",
    description:
      "Conduct structured online/telephone in-depth interviews (IDIs), moderate virtual focus groups, and code qualitative themes in English and Kiswahili. Conducted entirely online.",
    responsibilities: [
      "Facilitate structured interviews via phone, Zoom, or WhatsApp calls",
      "Transcribe, code, and synthesize behavioral themes accurately",
      "Collaborate remotely with quantitative leads on final reports",
    ],
    requirements: [
      "Fluency in English and Kiswahili (additional local languages a plus)",
      "Experience moderating interviews or writing qualitative summaries",
      "Quiet remote workspace and dependable internet connection",
    ],
  },
  {
    code: "STR-HR-03",
    title: "Field Research Coordinator & Enumerator Lead",
    department: "Field Operations & Ground Audits",
    location: "Nairobi & Regional Counties (Field-Based)",
    workMode: "FIELD_BASED",
    workModeLabel: "Field-Based (On Location)",
    employmentType: "Project-Linked / Contractual",
    description:
      "Coordinate on-the-ground retail kiosk audits, market price checks, and community intercepts during active study waves while overseeing enumerator quality and informed consent.",
    responsibilities: [
      "Supervise local field enumerators during scheduled audit windows",
      "Verify GPS location logs and perform respondent back-checks",
      "Submit daily field progress notes via the Stratum digital portal",
    ],
    requirements: [
      "Prior experience in field enumeration, CAPI/mobile survey tools, or retail audits",
      "Strong familiarity with local commercial markets and trade channels",
      "Smartphone with GPS capability and strong integrity",
    ],
  },
  {
    code: "STR-HR-04",
    title: "B2B Trade & Marketplace Operations Associate",
    department: "Stratum Marketplace & Intermediation",
    location: "Nairobi, Kenya (Remote / Field Flexible)",
    workMode: "FLEXIBLE",
    workModeLabel: "Remote + Occasional Visits",
    employmentType: "Full-Time / Rolling Intake",
    description:
      "Onboard vetted product sellers to Stratum Marketplace, coordinate wholesale buyer inquiries, and support B2B distributor screening across Kenya and East Africa.",
    responsibilities: [
      "Screen prospective marketplace sellers and verify product catalogs",
      "Coordinate buyer inquiries, quotes, and fulfillment follow-ups",
      "Maintain organized partner profiles and due-diligence checklists",
    ],
    requirements: [
      "Experience in B2B sales, e-commerce operations, or supply chain coordination",
      "Strong client communication and spreadsheet organization skills",
      "Self-directed work ethic in a remote-first environment",
    ],
  },
  {
    code: "STR-HR-05",
    title: "Data & Software Engineer (Research & Portal Systems)",
    department: "Digital Infrastructure & Stratum A.I.",
    location: "Anywhere in Kenya / Remote",
    workMode: "REMOTE_ONLINE",
    workModeLabel: "100% Online / Remote",
    employmentType: "Full-Time / Rolling Intake",
    description:
      "Build and maintain Stratum's polling engine, internal research portal, marketplace tooling, and data validation pipelines using TypeScript, Next.js, Hono, and Postgres.",
    responsibilities: [
      "Develop clean full-stack features across public and internal portals",
      "Build automated quality checks for survey and poll submissions",
      "Support reproducible data analytics and internal publishing workflows",
    ],
    requirements: [
      "Strong TypeScript / React / Node.js and relational SQL experience",
      "Comfort working asynchronously with a remote engineering and research team",
      "Care for clean UI, security, and reliable documentation",
    ],
  },
];

interface SavedApplication {
  roleCode: string;
  roleTitle: string;
  email: string;
  applicantName: string;
  referenceId: string;
  submittedAt: string;
}

const STORAGE_KEY = "stratum_career_applications_v1";

export function CareersWorkspace() {
  const [workModeFilter, setWorkModeFilter] = useState<"ALL" | WorkMode>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTarget, setActiveTarget] = useState<{
    code: string;
    title: string;
    workModeLabel: string;
  } | null>(null);

  const [savedApps, setSavedApps] = useState<SavedApplication[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [preferredMode, setPreferredMode] = useState("100% Online / Remote");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [motivation, setMotivation] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [extraFile, setExtraFile] = useState<File | null>(null);
  const [duplicateError, setDuplicateError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SavedApplication | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedApps(JSON.parse(raw));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPEN_ROLES.filter((r) => {
      const matchesMode = workModeFilter === "ALL" || r.workMode === workModeFilter;
      const matchesSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchesMode && matchesSearch;
    });
  }, [workModeFilter, searchQuery]);

  const hasAppliedCode = (code: string) =>
    savedApps.some((a) => a.roleCode === code);

  const openApplicationModal = (target: {
    code: string;
    title: string;
    workModeLabel: string;
  }) => {
    setActiveTarget(target);
    setDuplicateError(null);
    setReceipt(null);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTarget) return;

    const normalizedEmail = email.trim().toLowerCase();
    const alreadyApplied = savedApps.some(
      (a) =>
        a.roleCode === activeTarget.code &&
        a.email.toLowerCase() === normalizedEmail
    );

    if (alreadyApplied) {
      setDuplicateError(
        `An application for ${activeTarget.title} (${activeTarget.code}) has already been submitted using ${email}. Each candidate may apply only once per vacant position.`
      );
      return;
    }

    const newApp: SavedApplication = {
      roleCode: activeTarget.code,
      roleTitle: activeTarget.title,
      email: normalizedEmail,
      applicantName: fullName.trim(),
      referenceId: `APP-${activeTarget.code}-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toISOString(),
    };

    const updated = [...savedApps, newApp];
    setSavedApps(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setDuplicateError(null);
    setReceipt(newApp);
    setMotivation("");
    setCvFile(null);
    setExtraFile(null);
  };

  return (
    <>
      {/* Remote-First & Online Work Highlight Strip */}
      <section className="py-7 border-b border-border bg-background">
        <div className="institutional-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 border border-border bg-[#F4F7FA] dark:bg-card flex items-start gap-3.5">
              <Laptop className="size-5 text-[#004B87] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">Online &amp; Remote-First Roles</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Many research, moderation, coding, and engineering roles are 100% online—no daily reporting to a physical office.
                </p>
              </div>
            </div>

            <div className="p-5 border border-border bg-[#F4F7FA] dark:bg-card flex items-start gap-3.5">
              <Upload className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">Direct Online Application</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Submit your particulars, CV, and supporting documents directly on this page for each role or fellowship track.
                </p>
              </div>
            </div>

            <div className="p-5 border border-border bg-[#F4F7FA] dark:bg-card flex items-start gap-3.5">
              <ShieldCheck className="size-5 text-[#002B49] dark:text-sky-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">One Application Per Role</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  To ensure fair and orderly screening, each individual may submit one application per vacant position.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three-Stage Talent Pathways */}
      <section id="volunteering" className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40 scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                Talent Pathways
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                From Volunteering &amp; Online Gigs to Core Research Staff
              </h2>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                Start through our online or field fellowship, participate in paid project sprints, or apply directly for open practice mandates.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openApplicationModal({
                  code: "STR-TRK-FELLOW",
                  title: "Research & Field Volunteership Fellowship",
                  workModeLabel: "Online & Field Options",
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors shrink-0 cursor-pointer"
            >
              <HeartHandshake className="size-4" />
              <span>Apply for Fellowship</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ELEVATION_PATHWAYS.map((p) => {
              const IconComp = p.icon;
              const applied = hasAppliedCode(p.code);
              return (
                <div
                  key={p.step}
                  className={`bg-background border border-border border-t-[3px] ${p.accent} p-7 sm:p-8 flex flex-col justify-between space-y-6`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className={`size-10 flex items-center justify-center ${p.iconBg}`}>
                        <IconComp className="size-5" />
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs font-semibold text-muted-foreground block">
                          Track {p.step}
                        </span>
                        <span className="text-xs font-semibold text-[#004B87]">
                          {p.workModeLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-foreground leading-snug">
                      {p.title}
                    </h3>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {p.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-border">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                        Program Highlights
                      </span>
                      <ul className="space-y-2">
                        {p.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                            <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    {p.scrollTo ? (
                      <a
                        href={p.scrollTo}
                        className="w-full inline-flex items-center justify-between py-3 px-4 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                      >
                        <span>{p.ctaText}</span>
                        <ArrowRight className="size-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          openApplicationModal({
                            code: p.code,
                            title: p.title,
                            workModeLabel: p.workModeLabel,
                          })
                        }
                        className={`w-full inline-flex items-center justify-between py-3 px-4 rounded-[2px] text-sm font-semibold transition-colors cursor-pointer ${
                          applied
                            ? "bg-[#167D3C]/10 text-[#167D3C] border border-[#167D3C]/30"
                            : "bg-[#002B49] hover:bg-[#003E6B] text-white"
                        }`}
                      >
                        <span>{applied ? "Application Logged (View / Add Another Email)" : p.ctaText}</span>
                        <ArrowRight className="size-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles & Interactive Filter */}
      <section id="vacancies" className="py-16 sm:py-24 bg-background border-b border-border scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Open Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Vacant Positions &amp; Rolling Talent Tracks
              </h2>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                Filter by work arrangement to find 100% online roles or field-based assignments across Kenya.
              </p>
            </div>

            <div className="text-xs font-mono text-foreground bg-[#F4F7FA] dark:bg-muted px-4 py-2.5 border border-border shrink-0">
              <span className="text-[#004B87] font-semibold">OPERATIONS BASE:</span> Nairobi, Kenya (Remote-First)
            </div>
          </div>

          {/* Search & Work-Mode Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "ALL", label: "All Opportunities" },
                { id: "REMOTE_ONLINE", label: "100% Online / Remote" },
                { id: "FIELD_BASED", label: "Field-Based" },
                { id: "FLEXIBLE", label: "Remote + Occasional Field" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWorkModeFilter(tab.id as "ALL" | WorkMode)}
                  className={`px-4 py-2 rounded-[2px] text-sm font-medium border transition-colors cursor-pointer ${
                    workModeFilter === tab.id
                      ? "bg-[#002B49] text-white border-[#002B49] font-semibold"
                      : "bg-background text-foreground border-border hover:border-[#004B87]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search roles or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
              />
            </div>
          </div>

          {/* Role List */}
          <div className="space-y-5">
            {filteredRoles.map((role) => {
              const applied = hasAppliedCode(role.code);
              return (
                <div
                  key={role.code}
                  className="p-7 border border-border bg-card hover:border-[#004B87] transition-colors flex flex-col lg:flex-row lg:items-start justify-between gap-6"
                >
                  <div className="space-y-4 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="font-mono font-semibold text-[#004B87] bg-[#F4F7FA] dark:bg-muted px-2.5 py-1 border border-border">
                        {role.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold px-2.5 py-1 border ${
                          role.workMode === "REMOTE_ONLINE"
                            ? "bg-[#167D3C]/10 text-[#167D3C] border-[#167D3C]/30"
                            : "bg-[#004B87]/10 text-[#004B87] border-[#004B87]/25"
                        }`}
                      >
                        <Laptop className="size-3.5" />
                        {role.workModeLabel}
                      </span>
                      <span className="font-medium text-foreground">{role.department}</span>
                      <span className="text-border">|</span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <MapPin className="size-3.5" />
                        {role.location}
                      </span>
                      <span className="text-border">|</span>
                      <span className="text-muted-foreground">{role.employmentType}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-foreground">{role.title}</h3>

                    <p className="text-[15px] text-muted-foreground leading-relaxed">
                      {role.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-border">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                          Key Responsibilities
                        </span>
                        <ul className="space-y-1.5">
                          {role.responsibilities.map((resp) => (
                            <li key={resp} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                          What We Look For
                        </span>
                        <ul className="space-y-1.5">
                          {role.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="size-4 text-[#004B87] shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col gap-2.5 min-w-[220px] lg:pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        openApplicationModal({
                          code: role.code,
                          title: role.title,
                          workModeLabel: role.workModeLabel,
                        })
                      }
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] font-semibold text-sm transition-colors cursor-pointer ${
                        applied
                          ? "bg-[#167D3C] hover:bg-[#126630] text-white"
                          : "bg-[#002B49] hover:bg-[#003E6B] text-white"
                      }`}
                    >
                      <span>{applied ? "Applied (View Status)" : "Apply Online"}</span>
                      <ArrowRight className="size-4" />
                    </button>
                    <span className="text-xs text-muted-foreground text-center">
                      Upload CV &amp; particulars &middot; 1 application per role
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* General Talent Pool Card */}
          <div className="p-8 border border-border bg-[#F4F7FA] dark:bg-card flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                <Mail className="size-4" />
                <span>General Talent Pool</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Don&apos;t see your exact specialty listed?
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Submit a general profile with your CV and areas of interest. We reach out as new online research sprints and regional projects open.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openApplicationModal({
                  code: "STR-HR-GENERAL",
                  title: "General Talent Pool Submission",
                  workModeLabel: "Remote / Flexible",
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors shrink-0 cursor-pointer"
            >
              <Upload className="size-4" />
              <span>Submit General Profile</span>
            </button>
          </div>
        </div>
      </section>

      {/* Application & Particulars Upload Modal */}
      {activeTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveTarget(null)}
        >
          <div
            className="bg-background border border-border border-t-[3px] border-t-[#002B49] max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-border flex items-start justify-between gap-4 bg-[#F4F7FA] dark:bg-card">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#004B87]">{activeTarget.code}</span>
                  <span className="text-muted-foreground">&middot;</span>
                  <span className="text-[#167D3C] font-semibold">{activeTarget.workModeLabel}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Apply: {activeTarget.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  One application is permitted per candidate for each vacant position.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTarget(null)}
                aria-label="Close application form"
                className="p-2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              {receipt ? (
                <div className="space-y-6 text-center py-4">
                  <div className="size-12 bg-[#167D3C]/10 text-[#167D3C] border border-[#167D3C]/30 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="size-6" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                      Application Received
                    </span>
                    <h4 className="text-2xl font-semibold text-foreground">
                      Thank you, {receipt.applicantName}
                    </h4>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                      Your particulars for <strong className="text-foreground">{receipt.roleTitle}</strong> have been recorded. Reference ID:{" "}
                      <span className="font-mono font-semibold text-foreground">{receipt.referenceId}</span>.
                    </p>
                  </div>
                  <div className="p-4 border border-border bg-[#F4F7FA] dark:bg-muted/30 text-xs text-muted-foreground max-w-md mx-auto">
                    Our hiring desk enforces one submission per applicant per position. Shortlisted candidates will be contacted via email or WhatsApp.
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTarget(null)}
                    className="px-6 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold cursor-pointer"
                  >
                    Return to Careers
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplicationSubmit} className="space-y-5">
                  {duplicateError && (
                    <div className="p-4 border border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300 text-sm flex items-start gap-2.5">
                      <AlertCircle className="size-4.5 shrink-0 mt-0.5" />
                      <span>{duplicateError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full legal name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setDuplicateError(null);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Phone / WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+254 7XX XXX XXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Current City / County <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Nairobi, Kisumu, Nakuru"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Work Preference <span className="text-red-600">*</span>
                      </label>
                      <select
                        value={preferredMode}
                        onChange={(e) => setPreferredMode(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                      >
                        <option value="100% Online / Remote">100% Online / Remote</option>
                        <option value="Field-Based Assignments">Field-Based Assignments</option>
                        <option value="Flexible (Online & Field)">Flexible (Online &amp; Field)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        LinkedIn / Portfolio <span className="text-muted-foreground font-normal">(Optional)</span>
                      </label>
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/..."
                        value={portfolioUrl}
                        onChange={(e) => setPortfolioUrl(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                      />
                    </div>
                  </div>

                  {/* Document Uploads */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Upload CV / Resume (PDF/DOCX) <span className="text-red-600">*</span>
                      </label>
                      <label className="flex items-center justify-between gap-2 px-3.5 py-3 border border-dashed border-border hover:border-[#004B87] bg-[#F4F7FA]/60 dark:bg-muted/30 cursor-pointer text-xs">
                        <span className="inline-flex items-center gap-2 truncate text-foreground">
                          <FileText className="size-4 text-[#004B87] shrink-0" />
                          <span className="truncate">
                            {cvFile ? `${cvFile.name} (${Math.ceil(cvFile.size / 1024)} KB)` : "Choose CV file..."}
                          </span>
                        </span>
                        <Upload className="size-3.5 text-muted-foreground shrink-0" />
                        <input
                          type="file"
                          required
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                          className="sr-only"
                        />
                      </label>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        Supporting Document <span className="text-muted-foreground font-normal">(Optional)</span>
                      </label>
                      <label className="flex items-center justify-between gap-2 px-3.5 py-3 border border-dashed border-border hover:border-[#004B87] bg-[#F4F7FA]/60 dark:bg-muted/30 cursor-pointer text-xs">
                        <span className="inline-flex items-center gap-2 truncate text-foreground">
                          <FileText className="size-4 text-[#167D3C] shrink-0" />
                          <span className="truncate">
                            {extraFile ? `${extraFile.name} (${Math.ceil(extraFile.size / 1024)} KB)` : "Cover letter / certificate..."}
                          </span>
                        </span>
                        <Upload className="size-3.5 text-muted-foreground shrink-0" />
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.jpg,.png"
                          onChange={(e) => setExtraFile(e.target.files?.[0] || null)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-foreground">
                      Brief Background &amp; Relevant Experience <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Summarize your relevant research, analytical, technical, or field experience..."
                      value={motivation}
                      onChange={(e) => setMotivation(e.target.value)}
                      className="w-full p-3.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                    />
                  </div>

                  <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                      <Lock className="size-3.5 text-[#167D3C]" />
                      Used solely for recruitment screening
                    </span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveTarget(null)}
                        className="px-4 py-2.5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Submit Application
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
