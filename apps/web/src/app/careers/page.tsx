import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  Briefcase,
  Users2,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Globe2,
  MapPin,
  Mail,
  ShieldCheck,
  Building2,
  Award,
  Handshake,
  GraduationCap,
  TrendingUp,
  Zap,
  HeartHandshake,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Careers & Field Fellowship — Volunteering, Gigs & Staff Roles | Stratum",
  description:
    "Explore career, volunteering, and on-demand field gig pathways with Stratum Research Ltd. Join our grassroots Field Envoy Fellowship and grow with our Nairobi research desk.",
};

const ELEVATION_PATHWAYS = [
  {
    step: "01",
    stage: "Grassroots Intake",
    title: "Field Volunteership Fellowship",
    accent: "border-t-[#002B49]",
    iconBg: "bg-[#002B49] text-white",
    icon: GraduationCap,
    description:
      "Our foundational entry pathway for university students, early-career researchers, and community field contributors. Fellows receive structured training in digital survey instruments, GPS-verified fieldwork, dialect interviewing, and ethical research practices.",
    benefits: [
      "Structured training in digital fieldwork and ethical data collection",
      "Field logistics support and mobile data allowances on active assignments",
      "Verified Stratum Field Fellowship credential upon cohort completion",
      "Mentorship from research leads and quantitative analysts",
    ],
    ctaText: "Apply for Field Fellowship",
    ctaSubject: "Field Volunteer Fellowship Application",
  },
  {
    step: "02",
    stage: "Paid Sprint Roster",
    title: "On-Demand Project & Gig Enumerator",
    accent: "border-t-[#167D3C]",
    iconBg: "bg-[#167D3C] text-white",
    icon: Zap,
    description:
      "Trained fellows and vetted enumerators join our project-based field roster for commissioned client sprints—spanning retail kiosk audits, consumer intercepts, mystery shopping, and wholesale price tracking with clear milestone compensation.",
    benefits: [
      "Milestone-based compensation per verified assignment",
      "Flexible project sprint windows aligned with active studies",
      "Transparent quality review and direct payout settlement",
      "Priority roster invitations for regional commercial studies",
    ],
    ctaText: "Join On-Demand Field Roster",
    ctaSubject: "Project Gig Enumerator Roster Application",
  },
  {
    step: "03",
    stage: "Career Progression",
    title: "Contractual & Full-Time Research Staff",
    accent: "border-t-[#004B87]",
    iconBg: "bg-[#004B87] text-white",
    icon: TrendingUp,
    description:
      "High-performing roster members and experienced professionals advance into permanent or contractual appointments as Field Operations Coordinators, Quantitative Analysts, Qualitative Moderators, and Advisory Associates.",
    benefits: [
      "Salaried or long-term contractual roles anchored at Nairobi HQ",
      "Leadership over regional fieldwork squads and QA reviews",
      "Co-authorship on client dossiers and public research briefs",
      "Cross-practice exposure across Polls, Consulting, Digital, and AI",
    ],
    ctaText: "Review Practice Mandates",
    ctaLink: "#vacancies",
  },
];

const LIFE_AT_STRATUM = [
  {
    index: "01",
    title: "Learn and Grow",
    icon: Sparkles,
    description:
      "Continuous professional development, mentorship from senior research leads, and hands-on exposure to modern survey and econometric tooling.",
  },
  {
    index: "02",
    title: "Work Across Diverse Markets",
    icon: Globe2,
    description:
      "Collaborate on commercial questions spanning East African urban corridors, emerging informal trade hubs, and cross-border value chains.",
  },
  {
    index: "03",
    title: "Multidisciplinary Collaboration",
    icon: Users2,
    description:
      "Work alongside quantitative analysts, qualitative moderators, field supervisors, software engineers, and trade advisory specialists.",
  },
  {
    index: "04",
    title: "Build Empirical Rigor",
    icon: TrendingUp,
    description:
      "Master questionnaire design, statistical sampling calibration, GPS-verified retail audits, and disciplined insight synthesis.",
  },
  {
    index: "05",
    title: "Engage Real Markets & People",
    icon: Handshake,
    description:
      "Direct field engagement in the open-air markets, neighborhood dukas, and enterprises where authentic economic decisions happen.",
  },
  {
    index: "06",
    title: "Contribute to High-Impact Work",
    icon: Award,
    description:
      "Produce independent evidence that helps founders, enterprises, and capital allocators build sustainable products and distribution systems.",
  },
];

const OPEN_ROLES = [
  {
    code: "STR-HR-01",
    title: "Consumer & Market Research Analyst",
    department: "Quantitative & Econometric Practice",
    location: "Westlands, Nairobi / Hybrid",
    type: "Full-Time / Rolling Intake",
    description:
      "Design quantitative survey instruments, supervise sampling frames and data validation, and synthesize primary field observations into client-ready market intelligence and pricing models.",
    responsibilities: [
      "Design structured survey questionnaires and statistical weighting schemes",
      "Audit incoming primary datasets for quality, consistency, and outlier behavior",
      "Author executive research briefs and board-ready analytical memoranda",
    ],
  },
  {
    code: "STR-HR-02",
    title: "Field Operations Coordinator",
    department: "Fieldwork & Ground Telemetry",
    location: "Nairobi & Regional Corridors / Field-Based",
    type: "Full-Time / Project-Linked",
    description:
      "Coordinate enumerator squads across retail kiosk clusters and consumer intercepts, enforce GPS verification and quality checklists, and manage field timelines.",
    responsibilities: [
      "Recruit, train, and supervise grassroots field fellows and gig enumerators",
      "Enforce GPS-verified sampling boundaries and supervisor re-contact checks",
      "Coordinate bilingual and regional dialect fieldwork across target counties",
    ],
  },
  {
    code: "STR-HR-03",
    title: "B2B Intermediation & Trade Associate",
    department: "Commercial Advisory & Deal Room",
    location: "Nairobi HQ / Hybrid",
    type: "Full-Time / Rolling Intake",
    description:
      "Support distributor vetting, cross-border supplier due diligence, and structured commercial introductions governed under bilateral confidentiality protocols.",
    responsibilities: [
      "Conduct desktop and on-site readiness checks on regional distribution partners",
      "Maintain structured client brief documentation and partner comparison matrices",
      "Support scoping calls between African buyers and global supply partners",
    ],
  },
  {
    code: "STR-HR-04",
    title: "Qualitative Research Moderator (IDIs & FGDs)",
    department: "Qualitative & Behavioral Practice",
    location: "Nairobi / Field & Remote",
    type: "Contractual / Project Roster",
    description:
      "Moderate in-depth interviews (IDIs), focus group discussions, and ethnographic consumer studies across urban and peri-urban trading environments.",
    responsibilities: [
      "Facilitate structured interviews in English, Kiswahili, and regional languages",
      "Synthesize behavioral themes, friction points, and unmet category needs",
      "Collaborate with quantitative analysts to triangulate survey findings",
    ],
  },
  {
    code: "STR-HR-05",
    title: "Data & Applied AI Engineer",
    department: "Stratum A.I. & Digital Infrastructure",
    location: "Nairobi HQ / Remote-Friendly",
    type: "Full-Time / Rolling Intake",
    description:
      "Build data ingestion pipelines, analytical dashboards, and responsible NLP/clustering workflows supporting Stratum Polls, Research Studio, and client telemetry portals.",
    responsibilities: [
      "Develop clean Postgres/Drizzle data models and reproducible analytical pipelines",
      "Build automated anomaly detection for incoming field survey submissions",
      "Support internal research workspace tooling and client intelligence views",
    ],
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
        eyebrow="Careers, Volunteering & Field Fellowship"
        title="Curiosity Drives Better Questions. Better Questions Drive Better Insights."
        description="Join a community of researchers, field fellows, analysts, and strategists dedicated to understanding real markets and helping organisations make sound decisions."
        actions={
          <>
            <a
              href="#volunteering"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Field Fellowship &amp; Gigs</span>
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#vacancies"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <Briefcase className="size-4" />
              <span>Practice Roles</span>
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
              <span>Talent Architecture</span>
            </div>
            <dl className="space-y-3 text-sm border-t border-white/15 pt-4">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Primary Hub</dt>
                <dd className="text-white font-medium text-right">Westlands, Nairobi</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Entry Tracks</dt>
                <dd className="text-white font-medium text-right">Fellows, Gigs &amp; Staff</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Portal Access</dt>
                <dd className="text-white font-medium text-right">Dedicated Workspace</dd>
              </div>
            </dl>
          </div>
        }
      />

      {/* Three-Stage Talent Progression */}
      <section id="volunteering" className="py-16 sm:py-24 border-b border-border bg-[#F4F7FA] dark:bg-card/40 scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#167D3C]">
                Grassroots Talent Architecture
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                From Field Volunteering to Research Leadership
              </h2>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                Stratum builds its field and analytical capability from the ground up. Aspiring researchers can start through structured volunteering, gain verified field credentials, participate in paid project sprints, and progress into permanent staff roles.
              </p>
            </div>
            <a
              href="mailto:careers@stratumresearchltd.com?subject=Field%20Network%20Inquiry%20(Fellowship%20or%20Gigs)"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors shrink-0"
            >
              <HeartHandshake className="size-4" />
              <span>Register for Field Network</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ELEVATION_PATHWAYS.map((p) => {
              const IconComp = p.icon;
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
                          Stage {p.step}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#004B87]">
                          {p.stage}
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
                        Key Program Elements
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
                    {p.ctaLink ? (
                      <a
                        href={p.ctaLink}
                        className="w-full inline-flex items-center justify-between py-3 px-4 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                      >
                        <span>{p.ctaText}</span>
                        <ArrowRight className="size-4" />
                      </a>
                    ) : (
                      <a
                        href={`mailto:careers@stratumresearchltd.com?subject=${encodeURIComponent(p.ctaSubject || "Application")}`}
                        className="w-full inline-flex items-center justify-between py-3 px-4 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors"
                      >
                        <span>{p.ctaText}</span>
                        <ArrowRight className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Life at Stratum */}
      <section id="life-at-stratum" className="py-16 sm:py-24 border-b border-border bg-background scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
              Life at Stratum
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              A Community Driven by Curiosity &amp; Empirical Impact
            </h2>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              At Stratum, you will have opportunities to learn, contribute, develop new analytical skills, work across diverse markets, and grow professionally while producing evidence that guides real business decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIFE_AT_STRATUM.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 border border-border bg-card space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3.5">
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice Mandates & Rolling Talent Intake */}
      <section id="vacancies" className="py-16 sm:py-24 bg-[#F4F7FA] dark:bg-card/40 border-b border-border scroll-mt-24">
        <div className="institutional-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                Practice Mandates &amp; Roster Intake
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Current &amp; Rolling Talent Tracks
              </h2>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                We welcome applications from quantitative researchers, field coordinators, qualitative moderators, data engineers, and B2B trade associates.
              </p>
            </div>

            <div className="text-xs font-mono text-foreground bg-background px-4 py-2.5 border border-border shrink-0">
              <span className="text-[#004B87] font-semibold">HQ DESK:</span> Westlands, Nairobi
            </div>
          </div>

          <div className="space-y-4">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.code}
                className="p-7 border border-border bg-background hover:border-[#004B87] transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-3.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-mono font-semibold text-[#004B87] bg-[#F4F7FA] dark:bg-muted px-2.5 py-1 border border-border">
                      {role.code}
                    </span>
                    <span className="font-semibold text-foreground">
                      {role.department}
                    </span>
                    <span className="text-border">|</span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="size-3.5 text-[#167D3C]" />
                      {role.location}
                    </span>
                    <span className="text-border">|</span>
                    <span className="font-medium text-foreground">{role.type}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground">{role.title}</h3>

                  <p className="text-[15px] text-muted-foreground leading-relaxed">
                    {role.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                    {role.responsibilities.map((resp) => (
                      <div key={resp} className="flex items-start gap-2 text-sm text-foreground/90">
                        <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                        <span className="leading-snug">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 flex flex-col gap-2 min-w-[200px]">
                  <a
                    href={`mailto:careers@stratumresearchltd.com?subject=${encodeURIComponent(`Application: ${role.title} (${role.code})`)}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white font-semibold text-sm transition-colors text-center"
                  >
                    <span>Apply for Track</span>
                    <ArrowRight className="size-4" />
                  </a>
                  <span className="text-xs text-muted-foreground text-center">
                    Direct Talent Desk Review
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Unsolicited / Speculative Card */}
          <div className="p-8 border border-border bg-background flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
                <Mail className="size-4" />
                <span>General Applications</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Don&apos;t see your exact specialty listed?
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Send your CV and a brief note on your research, field, or commercial background to our Nairobi talent desk. We review speculative profiles continuously as new project corridors open.
              </p>
            </div>
            <a
              href="mailto:careers@stratumresearchltd.com?subject=General%20Application%20-%20Stratum%20Research%20Ltd"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-[#002B49] text-[#002B49] dark:text-sky-300 dark:border-sky-400/50 hover:bg-[#002B49] hover:text-white font-semibold text-sm transition-colors shrink-0"
            >
              <Mail className="size-4" />
              <span>careers@stratumresearchltd.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Standards & Ethics Strip */}
      <section className="py-14 bg-background border-b border-border">
        <div className="institutional-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-6 border border-border bg-card">
              <ShieldCheck className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Ethical Field Conduct</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All staff, fellows, and gig contributors adhere to informed consent, respondent privacy, and high ethical research standards.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 border border-border bg-card">
              <Lock className="size-5 text-[#004B87] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Dedicated Internal Portal</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Onboarded employees and fellows collaborate inside the Stratum Portal for assignments, messaging, and research drafting.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 border border-border bg-card">
              <Building2 className="size-5 text-[#002B49] dark:text-sky-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Equal-Opportunity Meritocracy</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Advancement across fellowships, paid gigs, and full-time appointments is driven by verified quality, integrity, and curiosity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Join Our Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to Build Your Career at the Frontier of Market Truth?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Whether you are starting through our grassroots Field Fellowship or bringing senior analytical experience, we invite you to connect with our team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="mailto:careers@stratumresearchltd.com?subject=Stratum%20Career%20Inquiry"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Apply to Talent Desk</span>
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>Contact Nairobi HQ</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
