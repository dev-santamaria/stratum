import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface InstitutionalPageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  variant?: "navy" | "paper" | "white";
  editorialSerif?: boolean;
  backgroundImage?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}

/**
 * Prominent institutional page header with a deliberately darker, higher-contrast
 * surface than the main page body so page identity and headings stand out clearly.
 */
export function InstitutionalPageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  variant = "navy",
  editorialSerif = false,
  backgroundImage,
  actions,
  aside,
}: InstitutionalPageHeaderProps) {
  const isNavy = variant === "navy";
  const bgClass =
    variant === "navy"
      ? "bg-[#061E34] text-white border-b-2 border-[#167D3C]/60"
      : variant === "paper"
        ? "bg-[#E2EBF4] dark:bg-[#0E2439] text-[#061E34] dark:text-white border-b-2 border-[#C2D3E3] dark:border-[#1D3E5E]"
        : "bg-[#EDF2F7] dark:bg-[#0D2134] text-[#061E34] dark:text-white border-b border-border";

  return (
    <section className={`relative overflow-hidden py-14 sm:py-18 lg:py-22 ${bgClass}`}>
      {isNavy && backgroundImage && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-center opacity-22"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061E34] via-[#061E34]/94 to-[#061E34]/75" />
        </div>
      )}

      <div className="relative z-10 institutional-container">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`mb-5 flex flex-wrap items-center gap-1.5 text-xs ${isNavy ? "text-slate-300" : "text-[#3B5570] dark:text-slate-300"
              }`}
          >
            <Link
              href="/"
              className={`transition-colors ${isNavy ? "hover:text-white" : "hover:text-[#061E34] dark:hover:text-white"
                }`}
            >
              Stratum Research Ltd
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="size-3.5 opacity-60" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={`transition-colors ${isNavy ? "hover:text-white" : "hover:text-[#061E34] dark:hover:text-white"
                      }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isNavy ? "text-white font-semibold" : "text-[#061E34] dark:text-white font-semibold"}>
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className={aside ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end" : "max-w-4xl"}>
          <div className={aside ? "lg:col-span-8 space-y-5" : "space-y-5"}>
            <div className="flex items-center gap-3">
              <span
                className={`h-0.5 w-8 ${isNavy ? "bg-[#22C55E]" : "bg-[#167D3C]"}`}
                aria-hidden="true"
              />
              <span
                className={`text-xs font-bold uppercase tracking-[0.14em] ${isNavy ? "text-emerald-300" : "text-[#167D3C] dark:text-emerald-300"
                  }`}
              >
                {eyebrow}
              </span>
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.12] ${editorialSerif ? "editorial-serif" : ""
                } ${isNavy ? "text-white" : "text-[#061E34] dark:text-white"}`}
            >
              {title}
            </h1>

            <p
              className={`text-base sm:text-[18px] leading-relaxed max-w-3xl font-normal ${isNavy ? "text-slate-200" : "text-[#2A435C] dark:text-slate-200"
                }`}
            >
              {description}
            </p>

            {actions && <div className="pt-2 flex flex-wrap items-center gap-3.5">{actions}</div>}
          </div>

          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
