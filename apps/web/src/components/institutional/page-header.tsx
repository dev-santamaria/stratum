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
 * Unified Gartner-grade institutional page hero header used across external
 * pages to enforce consistent typographic scale, optional editorial photography,
 * hairline dividers, and generous breathing room.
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
      ? "bg-[#002B49] text-white border-b border-[#12466E]"
      : variant === "paper"
        ? "bg-[#F4F7FA] dark:bg-card/50 text-foreground border-b border-border"
        : "bg-background text-foreground border-b border-border";

  return (
    <section className={`relative overflow-hidden py-14 sm:py-20 lg:py-24 ${bgClass}`}>
      {isNavy && backgroundImage && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002B49] via-[#002B49]/92 to-[#002B49]/72" />
        </div>
      )}

      <div className="relative z-10 institutional-container">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`mb-6 flex flex-wrap items-center gap-1.5 text-xs ${
              isNavy ? "text-slate-300" : "text-muted-foreground"
            }`}
          >
            <Link
              href="/"
              className={`transition-colors ${
                isNavy ? "hover:text-white" : "hover:text-primary"
              }`}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="size-3.5 opacity-60" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={`transition-colors ${
                      isNavy ? "hover:text-white" : "hover:text-primary"
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isNavy ? "text-white font-medium" : "text-foreground font-medium"}>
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
                className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                  isNavy ? "text-sky-200" : "text-[#004B87]"
                }`}
              >
                {eyebrow}
              </span>
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.1] ${
                editorialSerif ? "editorial-serif" : ""
              } ${isNavy ? "text-white" : "text-foreground"}`}
            >
              {title}
            </h1>

            <p
              className={`text-base sm:text-[17px] leading-relaxed max-w-3xl font-normal ${
                isNavy ? "text-slate-200" : "text-muted-foreground"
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
