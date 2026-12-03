"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  MessageSquare,
  Search,
  CheckCircle2,
  ChevronDown,
  Building2,
  FileText,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  category: "scoping" | "research" | "nda" | "intermediation";
  badge: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    category: "scoping",
    badge: "Intake & Review",
    question: "What happens immediately after submitting an enquiry brief?",
    answer:
      "Our team at our Nairobi headquarters reviews your target market requirements, evaluates methodological feasibility, and prepares a tailored scoping memo outlining recommended sampling parameters, expected milestones, deliverable formats, and timeline considerations without obligation.",
  },
  {
    category: "scoping",
    badge: "Phased Scoping",
    question: "Can an organization commission a phased pilot or exploratory study?",
    answer:
      "Yes. We frequently structure engagements modularly. Phase 1 typically evaluates preliminary feasibility, market sizing, or exploratory consumer intercepts. Upon client review and sign-off, Phase 2 scales into full quantitative subnational fieldwork or partner intermediation.",
  },
  {
    category: "scoping",
    badge: "Deliverables",
    question: "What format do Stratum project deliverables take?",
    answer:
      "Deliverables are tailored to decision-makers. Depending on the service line, they include clean microdata files (Excel/CSV/SPSS), statistical cross-tabulations, visual executive slide decks, competitor margin benchmarks, or screened distributor due-diligence dossiers.",
  },
  {
    category: "research",
    badge: "Research Rigor",
    question: "What professional standards govern Stratum's empirical research?",
    answer:
      "Stratum enforces double-blind survey protocols, GPS location verification, and supervisory back-checks on field interviews. All survey designs and data collection prioritize informed respondent consent, ethical research conduct, and applicable data privacy protections.",
  },
  {
    category: "research",
    badge: "Informal Trade",
    question: "How does Stratum capture data in informal retail channels (dukas, kiosks, and open-air markets)?",
    answer:
      "A large share of everyday retail trade across East Africa occurs in informal channels that standard desk research misses. Stratum deploys trained local-language field researchers directly into open-air wholesale hubs and neighborhood kiosks to record actual shelf prices, out-of-stock frequencies, and purchasing behavior.",
  },
  {
    category: "research",
    badge: "Field Mobilization",
    question: "How quickly can field studies be mobilized in target markets?",
    answer:
      "For East African projects directed from our Nairobi headquarters, initial field reconnaissance and questionnaire piloting typically commence within 5 to 7 business days following bilateral scoping approval, with validated preliminary findings delivered based on agreed geographic complexity.",
  },
  {
    category: "nda",
    badge: "Data Privacy & NDA",
    question: "How are confidentiality and intellectual property governed?",
    answer:
      "Stratum operates under strict bilateral mutual Non-Disclosure Agreements (NDAs) executed prior to sharing proprietary product formulations, pricing targets, or commercial expansion theses. All client briefings and analytical outputs are handled under strict confidentiality.",
  },
  {
    category: "nda",
    badge: "IP Ownership",
    question: "Who owns the commissioned research data and final outputs?",
    answer:
      "Upon completion and settlement of a custom commissioned research mandate, the client holds exclusive proprietary ownership of the customized dataset, analysis, and strategic recommendations.",
  },
  {
    category: "intermediation",
    badge: "Partner Vetting",
    question: "How does Stratum handle partner vetting and business intermediation?",
    answer:
      "Our commercial intermediation practice conducts structured due diligence on potential local distributors, suppliers, and strategic partners—including registry verification, physical warehouse visits, capacity checks, and reference reviews prior to formal introductions.",
  },
  {
    category: "intermediation",
    badge: "Stratum Model",
    question: "How does Stratum differ from traditional research agencies and general consultancies?",
    answer:
      "Traditional research agencies often deliver theoretical decks without commercial follow-through, while general consultancies frequently rely on secondary desk estimates without grassroots informal-trade visibility. Stratum connects primary ground research, competitor intelligence, and vetted business intermediation under one Nairobi-directed practice.",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "scoping", label: "Intake & Scoping" },
  { id: "research", label: "Fieldwork & Rigor" },
  { id: "nda", label: "Confidentiality & NDAs" },
  { id: "intermediation", label: "Intermediation & Partnerships" },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-executive.jpg"
        breadcrumbs={[{ label: "Institution" }, { label: "Governance & FAQ" }]}
        eyebrow="Frequently Asked Questions"
        title="Everything You Need to Know About Engaging Stratum"
        description="Clear answers regarding our scoping process, primary research standards, bilateral NDAs, business intermediation protocols, and project deliverables."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Submit Enquiry Brief</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="tel:+254721154382"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <PhoneCall className="size-4 text-sky-200" />
              <span>+254 721 154382</span>
            </a>
            <a
              href="https://wa.me/254721154382"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-emerald-400/40 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-100 text-sm font-medium transition-colors"
            >
              <MessageSquare className="size-4" />
              <span>WhatsApp Desk</span>
            </a>
          </>
        }
      />

      {/* Category Filter & Search */}
      <section className="py-6 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-[2px] text-sm font-medium transition-colors cursor-pointer border ${
                    activeCategory === cat.id
                      ? "bg-[#002B49] text-white border-[#002B49] font-semibold"
                      : "bg-background text-foreground border-border hover:border-[#004B87]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search questions or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Accordion Grid */}
      <section className="py-16 sm:py-24 border-b border-border bg-background">
        <div className="institutional-container">
          {filteredFaqs.length === 0 ? (
            <div className="p-12 text-center space-y-4 bg-[#F4F7FA] dark:bg-card/40 border border-border max-w-xl mx-auto">
              <HelpCircle className="size-8 text-muted-foreground mx-auto" />
              <h3 className="text-lg font-semibold text-foreground">No matching questions found</h3>
              <p className="text-sm text-muted-foreground">
                No questions matched &ldquo;{searchQuery}&rdquo;. Try another keyword or contact our Nairobi desk directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="px-5 py-2.5 rounded-[2px] bg-[#002B49] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`border transition-colors ${
                      isOpen
                        ? "border-[#004B87] border-t-[3px] border-t-[#002B49] bg-[#F4F7FA]/60 dark:bg-card"
                        : "border-border bg-card hover:border-[#004B87]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="space-y-2">
                        <span className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-[#004B87] block">
                          {faq.badge}
                        </span>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`size-5 text-muted-foreground shrink-0 transition-transform duration-200 mt-1 ${
                          isOpen ? "rotate-180 text-[#004B87]" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-4 text-[15px] text-muted-foreground leading-relaxed border-t border-border space-y-4">
                        <p>{faq.answer}</p>
                        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-1">
                          <CheckCircle2 className="size-3.5 text-[#167D3C]" />
                          <span>Standard Stratum Engagement Protocol</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Governance Strip */}
      <section className="py-14 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-6 border border-border bg-background">
              <ShieldCheck className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Bilateral NDA Protocol</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Every commercial briefing is protected under enforceable mutual confidentiality agreements.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 border border-border bg-background">
              <FileText className="size-5 text-[#004B87] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Research Ethics &amp; Privacy</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Field research prioritizes informed respondent consent, ethical conduct, and responsible data handling.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 border border-border bg-background">
              <Building2 className="size-5 text-[#002B49] dark:text-sky-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Nairobi Operations</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Coordinated from Nairobi, Kenya with disciplined quality control across remote and field teams.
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
              Commission a Mandate
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to Scope Your Next Research or Intelligence Study?
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Submit an intake brief or connect directly with our Nairobi advisory desk to discuss scope, sample design, and timelines.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Submit Scoping Brief</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="tel:+254721154382"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <PhoneCall className="size-4" />
              <span>+254 721 154382</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
