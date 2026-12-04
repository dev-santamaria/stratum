"use client";

import React from "react";
import Image from "next/image";

export interface StratumLogoProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  showWordmark?: boolean;
  showSubtitle?: boolean;
  variant?: "default" | "dark" | "monochrome";
  format?: "svg" | "png" | "image" | "lockup";
  fitted?: boolean;
  priority?: boolean;
}

export function StratumLogo({
  className = "",
  size = "md",
  showWordmark = true,
  showSubtitle = false,
  variant = "default",
  format = "image",
  priority = true,
}: StratumLogoProps) {
  const fullLogoSizes = {
    xs: { class: "h-8 sm:h-9 w-auto" },
    sm: { class: "h-10 sm:h-11 w-auto" },
    md: { class: "h-12 sm:h-13 md:h-14 lg:h-[56px] w-auto" },
    lg: { class: "h-16 sm:h-17 md:h-[70px] w-auto" },
    xl: { class: "h-20 sm:h-22 md:h-[88px] w-auto" },
    "2xl": { class: "h-24 sm:h-28 md:h-[110px] w-auto" },
  }[size] || { class: "h-12 sm:h-13 md:h-14 lg:h-[56px] w-auto" };

  const markSizes = {
    xs: { class: "h-7 w-auto" },
    sm: { class: "h-9 sm:h-10 w-auto" },
    md: { class: "h-11 sm:h-12 w-auto" },
    lg: { class: "h-14 w-auto" },
    xl: { class: "h-16 w-auto" },
    "2xl": { class: "h-20 w-auto" },
  }[size] || { class: "h-10 w-auto" };

  const isDark = variant === "dark";
  const isMono = variant === "monochrome";

  // High-prominence institutional lockup: Emblem + unmistakable bold STRATUM RESEARCH LTD text
  if (format === "lockup") {
    return (
      <div
        className={`inline-flex items-center gap-3 select-none shrink-0 ${
          isMono ? "grayscale contrast-125" : ""
        } ${className}`}
        role="img"
        aria-label="Stratum Research Ltd"
      >
        <div
          className={`flex items-center justify-center shrink-0 ${
            isDark ? "bg-white p-1 rounded-[2px]" : ""
          }`}
        >
          <Image
            src="/images/logo/stratfavicon.png"
            alt=""
            width={962}
            height={1034}
            priority={priority}
            className={`${markSizes.class} object-contain`}
          />
        </div>
        <div className="flex flex-col leading-none">
          <span
            className={`text-[18px] sm:text-[20px] font-bold tracking-[0.04em] uppercase ${
              isDark ? "text-white" : "text-[#061E34] dark:text-white"
            }`}
          >
            STRATUM{" "}
            <span
              className={
                isDark
                  ? "text-sky-200 font-semibold"
                  : "text-[#167D3C] dark:text-emerald-400 font-semibold"
              }
            >
              RESEARCH LTD
            </span>
          </span>
          {showSubtitle && (
            <span
              className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                isDark ? "text-slate-300" : "text-[#35526E] dark:text-slate-300"
              }`}
            >
              Market Intelligence &middot; Strategy &middot; Intermediation
            </span>
          )}
        </div>
      </div>
    );
  }

  // Emblem-only mode
  if (!showWordmark) {
    return (
      <div
        className={`inline-flex items-center justify-center select-none shrink-0 ${
          isMono ? "grayscale contrast-125" : ""
        } ${className}`}
        role="img"
        aria-label="STRATUM Emblem"
      >
        <Image
          src="/images/logo/stratfavicon.png"
          alt="STRATUM Emblem"
          width={962}
          height={1034}
          priority={priority}
          className={`${markSizes.class} object-contain`}
        />
      </div>
    );
  }

  // Full graphic logo image
  return (
    <div
      className={`inline-flex items-center select-none shrink-0 ${
        isDark
          ? "bg-white px-3 py-1.5 rounded-[2px] shadow-xs"
          : "mix-blend-multiply dark:mix-blend-normal dark:bg-white dark:px-3 dark:py-1.5 dark:rounded-[2px]"
      } ${isMono ? "grayscale contrast-125" : ""} ${className}`}
      role="img"
      aria-label="Stratum Research Ltd Logo"
    >
      <Image
        src="/images/logo/stratLogo.jpeg"
        alt="Stratum Research Ltd"
        width={1316}
        height={360}
        priority={priority}
        className={`${fullLogoSizes.class} object-contain`}
      />
    </div>
  );
}
