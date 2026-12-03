"use client";

import React, { useState, useRef, useId, useEffect } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  Download,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  Shield,
  Leaf,
  Sliders,
  Sparkles,
  ExternalLink,
  Info,
  RefreshCw,
  Eye,
  FileCode,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  User,
  Briefcase,
  Building2,
  Share2,
  ImageIcon,
} from "lucide-react";

export interface SignatureData {
  fullName: string;
  honorific: string;
  pronouns: string;
  showPronouns: boolean;
  jobTitle: string;
  department: string;
  companyName: string;
  email: string;
  mobile: string;
  directPhone: string;
  showDirectPhone: boolean;
  website: string;
  location: string;
  linkedinUrl: string;
  showLinkedin: boolean;
  calendarUrl: string;
  showCalendar: boolean;
  ctaText: string;
  ctaUrl: string;
  showCta: boolean;
  logoType: "wordmark" | "emblem" | "combo";
  logoWidth: number;
  baseAssetUrl: string;
  layoutVariant: "executive" | "horizontal-bar" | "compact" | "modern-card";
  accentColor: "navy" | "emerald" | "sapphire";
  showDisclaimer: boolean;
  disclaimerText: string;
  showEcoNotice: boolean;
  showSecurityBadge: boolean;
}

const DEFAULT_DISCLAIMER =
  "CONFIDENTIALITY & LEGAL PRIVILEGE NOTICE: The contents of this email message and any accompanying files or attachments are intended solely for the use of the designated recipient(s) and may contain confidential, proprietary, commercially sensitive, and/or legally privileged information belonging to STRATUM Research Ltd. and its affiliates. If you are not an intended recipient or have received this communication in error, please immediately alert the sender by reply email, permanently delete this message and all attachments from your systems, and refrain from reading, printing, copying, distributing, or taking any action in reliance on its contents. STRATUM Research Ltd. accepts no liability for errors, omissions, or intercepted transmissions resulting from electronic transit.";

const PRESET_PROFILES: Record<string, Partial<SignatureData> & { label: string; roleSummary: string }> = {
  compact: {
    label: "Compact Minimalist (Zoho)",
    roleSummary: "Zoho Mail • Image Ready",
    honorific: "",
    fullName: "David Mandela",
    pronouns: "(He/Him)",
    showPronouns: false,
    jobTitle: "Principal & Head of Research",
    department: "Market Intelligence • Strategic Research • Business Intermediation",
    companyName: "STRATUM Research Ltd",
    email: "mandela@stratumresearchltd.com",
    mobile: "+254 721 154382",
    directPhone: "+254 721 154382",
    showDirectPhone: false,
    website: "stratumresearchltd.com",
    location: "Nairobi, Kenya",
    linkedinUrl: "https://www.linkedin.com/company/stratum-research",
    showLinkedin: false,
    calendarUrl: "",
    showCalendar: false,
    ctaText: "",
    ctaUrl: "",
    showCta: false,
    logoType: "emblem",
    layoutVariant: "compact",
    accentColor: "emerald",
    baseAssetUrl: "https://stratumresearchltd.com",
  },
  executive: {
    label: "Managing Partner",
    roleSummary: "Executive Leadership & Strategy",
    honorific: "Dr.",
    fullName: "David Mandela",
    pronouns: "(He/Him)",
    showPronouns: false,
    jobTitle: "Managing Partner & Chief Investment Strategist",
    department: "Market Intelligence • Strategic Research • Business Intermediation",
    companyName: "STRATUM Research Ltd",
    email: "mandela@stratumresearchltd.com",
    mobile: "+254 721 154382",
    directPhone: "+254 721 154382",
    showDirectPhone: false,
    website: "stratumresearchltd.com",
    location: "Nairobi, Kenya",
    linkedinUrl: "https://www.linkedin.com/company/stratum-research",
    showLinkedin: true,
    calendarUrl: "https://calendly.com/stratum-mandela",
    showCalendar: true,
    ctaText: "Access 2026 Pan-African Capital Report →",
    ctaUrl: "https://stratumresearchltd.com/reports",
    showCta: true,
    logoType: "wordmark",
    layoutVariant: "executive",
    accentColor: "navy",
    baseAssetUrl: "https://stratumresearchltd.com",
  },
  analyst: {
    label: "Macro Analyst",
    roleSummary: "Quantitative & Telemetry",
    honorific: "",
    fullName: "Amina Al-Mansoor, CFA",
    pronouns: "(She/Her)",
    showPronouns: true,
    jobTitle: "Head of Quantitative Research & Telemetry",
    department: "Market Intelligence • Strategic Research • Business Intermediation",
    companyName: "STRATUM Research Ltd",
    email: "amina.almansoor@stratumresearchltd.com",
    mobile: "+254 721 154382",
    directPhone: "+254 721 154382",
    showDirectPhone: false,
    website: "stratumresearchltd.com",
    location: "Nairobi, Kenya",
    linkedinUrl: "https://www.linkedin.com/company/stratum-research",
    showLinkedin: true,
    calendarUrl: "",
    showCalendar: false,
    ctaText: "Live East Africa Telemetry Index →",
    ctaUrl: "https://stratumresearchltd.com/insights",
    showCta: true,
    logoType: "combo",
    layoutVariant: "horizontal-bar",
    accentColor: "emerald",
    baseAssetUrl: "https://stratumresearchltd.com",
  },
  dealDesk: {
    label: "Deal Desk Director",
    roleSummary: "Origination & Partnerships",
    honorific: "",
    fullName: "Kofi Boateng",
    pronouns: "(He/Him)",
    showPronouns: false,
    jobTitle: "Director of Deal Origination & Capital Solutions",
    department: "Market Intelligence • Strategic Research • Business Intermediation",
    companyName: "STRATUM Research Ltd",
    email: "kofi.boateng@stratumresearchltd.com",
    mobile: "+254 721 154382",
    directPhone: "+254 721 154382",
    showDirectPhone: false,
    website: "stratumresearchltd.com",
    location: "Nairobi, Kenya",
    linkedinUrl: "https://www.linkedin.com/company/stratum-research",
    showLinkedin: true,
    calendarUrl: "https://calendly.com/kofi-boateng-stratum",
    showCalendar: true,
    ctaText: "Schedule Institutional Deal Briefing →",
    ctaUrl: "https://stratumresearchltd.com/contact",
    showCta: true,
    logoType: "wordmark",
    layoutVariant: "modern-card",
    accentColor: "sapphire",
    baseAssetUrl: "https://stratumresearchltd.com",
  },
};

export function EmailSignatureGenerator() {
  const [activePreset, setActivePreset] = useState<string>("compact");
  const [activeTab, setActiveTab] = useState<"visual" | "html" | "guide">("visual");
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [previewBg, setPreviewBg] = useState<"white" | "slate" | "navy">("white");
  const [currentOrigin, setCurrentOrigin] = useState<string>("");

  // Form State initialized to exact user profile & compact layout
  const [state, setState] = useState<SignatureData>({
    fullName: "David Mandela",
    honorific: "",
    pronouns: "(He/Him)",
    showPronouns: false,
    jobTitle: "Principal & Head of Research",
    department: "Market Intelligence • Strategic Research • Business Intermediation",
    companyName: "STRATUM Research Ltd",
    email: "mandela@stratumresearchltd.com",
    mobile: "+254 721 154382",
    directPhone: "+254 721 154382",
    showDirectPhone: false,
    website: "stratumresearchltd.com",
    location: "Nairobi, Kenya",
    linkedinUrl: "https://www.linkedin.com/company/stratum-research",
    showLinkedin: false,
    calendarUrl: "",
    showCalendar: false,
    ctaText: "",
    ctaUrl: "",
    showCta: false,
    logoType: "emblem",
    logoWidth: 175,
    baseAssetUrl: "https://stratumresearchltd.com",
    layoutVariant: "compact",
    accentColor: "emerald",
    showDisclaimer: true,
    disclaimerText: DEFAULT_DISCLAIMER,
    showEcoNotice: true,
    showSecurityBadge: false,
  });

  // Track origin
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.origin) {
      setCurrentOrigin(window.location.origin);
    }
  }, []);

  const handlePresetSelect = (presetKey: string) => {
    setActivePreset(presetKey);
    const p = PRESET_PROFILES[presetKey];
    if (p) {
      setState((prev) => ({
        ...prev,
        ...p,
      }));
    }
  };

  const getAccentHex = (accent: "navy" | "emerald" | "sapphire") => {
    switch (accent) {
      case "emerald":
        return "#167D3C";
      case "sapphire":
        return "#004B87";
      case "navy":
      default:
        return "#002B49";
    }
  };

  // Build bulletproof HTML string for email clients (using inline styles and tables)
  const generateEmailHtml = (isForClipboard = false): string => {
    const accentHex = getAccentHex(state.accentColor);
    const navyHex = "#002B49";
    const sapphireHex = "#004B87";
    const emeraldHex = "#167D3C";
    const slateHex = "#64748B";
    const borderHex = "#E2E8F0";

    // Logo image paths:
    // In live browser preview, ALWAYS use relative path ("/images/logo/...") so Next.js static files ALWAYS render without broken placeholders!
    // When exporting or copying for clipboard, use the user-configured baseAssetUrl (e.g. http://localhost:3000 in dev, or https://stratumresearch.com in production)
    const exportBase = state.baseAssetUrl ? state.baseAssetUrl.trim().replace(/\/+$/, "") : "";
    const wordmarkImgUrl = isForClipboard && exportBase
      ? `${exportBase}/images/logo/stratLogo.jpeg`
      : "/images/logo/stratLogo.jpeg";
    const emblemImgUrl = isForClipboard && exportBase
      ? `${exportBase}/images/logo/stratfavicon.png`
      : "/images/logo/stratfavicon.png";

    // Calibrated aspect ratios for crisp Outlook and Gmail rendering:
    // stratLogo.jpeg is 1316 x 360 (ratio ~0.2736)
    // stratfavicon.png is 962 x 1034 (ratio ~1.0748)
    const wordmarkHeight = Math.round(state.logoWidth * (360 / 1316));
    const emblemSize = state.logoType === "combo" ? 44 : Math.round(state.logoWidth * 0.42);
    const emblemHeight = Math.round(emblemSize * (1034 / 962));

    const destinationUrl = state.website.startsWith("http")
      ? state.website
      : "https://" + state.website;

    const fullDisplayName = `${state.honorific ? state.honorific + " " : ""}${state.fullName}${
      state.showPronouns && state.pronouns ? " " + state.pronouns : ""
    }`;

    // Logo cell rendering based on selection
    let logoHtml = "";
    if (state.logoType === "wordmark") {
      logoHtml = `
        <a href="${destinationUrl}" target="_blank" style="text-decoration: none; display: inline-block;">
          <img src="${wordmarkImgUrl}" alt="${state.companyName}" width="${state.logoWidth}" height="${wordmarkHeight}" style="display: block; border: 0; outline: none; width: ${state.logoWidth}px; height: ${wordmarkHeight}px; max-width: 100%;" />
        </a>
      `;
    } else if (state.logoType === "emblem") {
      logoHtml = `
        <a href="${destinationUrl}" target="_blank" style="text-decoration: none; display: inline-block;">
          <img src="${emblemImgUrl}" alt="${state.companyName} Emblem" width="${emblemSize}" height="${emblemHeight}" style="display: block; border: 0; outline: none; width: ${emblemSize}px; height: ${emblemHeight}px; max-width: 100%;" />
        </a>
      `;
    } else {
      // Combo: emblem + wordmark
      logoHtml = `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, sans-serif; border-collapse: collapse;">
          <tr>
            <td valign="middle" style="padding-right: 10px;">
              <a href="${destinationUrl}" target="_blank" style="text-decoration: none; display: inline-block;">
                <img src="${emblemImgUrl}" alt="Stratum Emblem" width="${emblemSize}" height="${emblemHeight}" style="display: block; border: 0; outline: none; width: ${emblemSize}px; height: ${emblemHeight}px;" />
              </a>
            </td>
            <td valign="middle" style="border-left: 2px solid ${emeraldHex}; padding-left: 10px;">
              <span style="font-size: 14px; font-weight: 800; letter-spacing: 1.5px; color: ${navyHex}; display: block; line-height: 1.2;">STRATUM</span>
              <span style="font-size: 8px; font-weight: 700; letter-spacing: 2px; color: ${emeraldHex}; display: block; line-height: 1.2;">RESEARCH &amp; ADVISORY</span>
            </td>
          </tr>
        </table>
      `;
    }

    // Contact items table rows
    const contactRowsHtml = `
      <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 11px; line-height: 1.5; color: #334155;">
        <tr>
          <td style="padding: 2px 0;">
            <span style="color: ${emeraldHex}; font-weight: bold; margin-right: 6px;">M:</span>
            <a href="tel:${state.mobile.replace(/\s+/g, "")}" style="color: #0F172A; text-decoration: none; font-weight: 600;">${state.mobile}</a>
            ${
              state.showDirectPhone && state.directPhone
                ? `&nbsp;&nbsp;<span style="color: ${slateHex};">|</span>&nbsp;&nbsp;<span style="color: ${sapphireHex}; font-weight: bold; margin-right: 4px;">D:</span><a href="tel:${state.directPhone.replace(
                    /\s+/g,
                    ""
                  )}" style="color: #334155; text-decoration: none;">${state.directPhone}</a>`
                : ""
            }
          </td>
        </tr>
        <tr>
          <td style="padding: 2px 0;">
            <span style="color: ${sapphireHex}; font-weight: bold; margin-right: 6px;">E:</span>
            <a href="mailto:${state.email}" style="color: ${sapphireHex}; text-decoration: none; font-weight: 600;">${state.email}</a>
            &nbsp;&nbsp;<span style="color: ${slateHex};">|</span>&nbsp;&nbsp;
            <span style="color: ${emeraldHex}; font-weight: bold; margin-right: 4px;">W:</span>
            <a href="${state.website.startsWith("http") ? state.website : "https://" + state.website}" target="_blank" style="color: #0F172A; text-decoration: none;">${state.website}</a>
          </td>
        </tr>
        ${
          state.location
            ? `
        <tr>
          <td style="padding: 2px 0; color: ${slateHex};">
            <span style="color: ${accentHex}; font-weight: bold; margin-right: 6px;">HQ:</span>
            <span>${state.location}</span>
          </td>
        </tr>
        `
            : ""
        }
      </table>
    `;

    // Badges / Social / CTA
    const linksRowHtml = `
      <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 10px; margin-top: 6px; line-height: 1.4;">
        <tr>
          <td valign="middle">
            ${
              state.showLinkedin && state.linkedinUrl
                ? `
              <a href="${state.linkedinUrl}" target="_blank" style="text-decoration: none; color: ${sapphireHex}; font-weight: 600; display: inline-block; margin-right: 12px; background-color: #F1F5F9; padding: 2px 8px; border-radius: 4px; border: 1px solid #CBD5E1;">
                LinkedIn &#8599;
              </a>
              `
                : ""
            }
            ${
              state.showCalendar && state.calendarUrl
                ? `
              <a href="${state.calendarUrl}" target="_blank" style="text-decoration: none; color: ${emeraldHex}; font-weight: 600; display: inline-block; margin-right: 12px; background-color: #ECFDF5; padding: 2px 8px; border-radius: 4px; border: 1px solid #A7F3D0;">
                Book Briefing &#128197;
              </a>
              `
                : ""
            }
            ${
              state.showSecurityBadge
                ? `
              <span style="display: inline-block; color: ${slateHex}; font-size: 9.5px; background-color: #F8FAFC; padding: 2px 6px; border-radius: 4px; border: 1px solid #E2E8F0;">
                &#128274; Verified Institutional Sender
              </span>
              `
                : ""
            }
          </td>
        </tr>
      </table>
    `;

    const ctaBannerHtml =
      state.showCta && state.ctaText
        ? `
      <div style="margin-top: 8px; padding-top: 6px; border-top: 1px dashed #CBD5E1;">
        <a href="${state.ctaUrl || state.baseAssetUrl}" target="_blank" style="text-decoration: none; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10.5px; font-weight: 700; color: ${accentHex}; display: inline-block;">
          &#9656; ${state.ctaText}
        </a>
      </div>
    `
        : "";

    // Assemble Variant Specific Layout
    let signatureCore = "";

    if (state.layoutVariant === "executive") {
      // Classic Executive: Logo on left, vertical slate/navy bar, content on right
      signatureCore = `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse; line-height: 1.35; text-align: left;">
          <tr>
            <td valign="top" style="padding-right: 18px; padding-top: 2px; text-align: center;">
              ${logoHtml}
            </td>
            <td valign="top" style="width: 2px; background-color: ${accentHex}; padding: 0; line-height: 1px; font-size: 1px;">
              <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" width="2" height="1" style="display: block; border: 0;" />
            </td>
            <td valign="top" style="padding-left: 18px;">
              <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse;">
                <tr>
                  <td style="padding-bottom: 2px;">
                    <span style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 15px; font-weight: 800; color: ${navyHex}; letter-spacing: -0.2px; display: inline-block;">
                      ${fullDisplayName}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 2px;">
                    <span style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 11.5px; font-weight: 700; color: ${emeraldHex};">
                      ${state.jobTitle}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 8px;">
                    <span style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 10.5px; font-weight: 600; color: ${slateHex}; text-transform: uppercase; letter-spacing: 0.5px;">
                      ${state.department} &bull; ${state.companyName}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    ${contactRowsHtml}
                    ${linksRowHtml}
                    ${ctaBannerHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    } else if (state.layoutVariant === "horizontal-bar") {
      // Horizontal Bar: Navy & Emerald dual bar on left, logo & details organized
      signatureCore = `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse; line-height: 1.35; text-align: left;">
          <tr>
            <td valign="top" style="width: 4px; background: linear-gradient(to bottom, #002B49, #167D3C); padding: 0;">
              <table cellpadding="0" cellspacing="0" border="0" style="height: 100%; width: 4px; border-collapse: collapse;">
                <tr><td style="background-color: #002B49; width: 4px; height: 50%;"></td></tr>
                <tr><td style="background-color: #167D3C; width: 4px; height: 50%;"></td></tr>
              </table>
            </td>
            <td valign="top" style="padding-left: 16px;">
              <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse;">
                <tr>
                  <td style="padding-bottom: 8px;">
                    ${logoHtml}
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 2px;">
                    <span style="font-size: 15px; font-weight: 800; color: ${navyHex};">
                      ${fullDisplayName}
                    </span>
                    <span style="font-size: 11px; font-weight: 600; color: ${emeraldHex}; margin-left: 8px;">
                      ${state.jobTitle}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 6px;">
                    <span style="font-size: 10.5px; color: ${slateHex};">
                      ${state.department} &bull; <strong style="color: ${navyHex};">${state.companyName}</strong>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 4px; border-top: 1px solid ${borderHex};">
                    ${contactRowsHtml}
                    ${linksRowHtml}
                    ${ctaBannerHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    } else if (state.layoutVariant === "compact") {
      // Compact: minimal vertical profile for busy threads & Zoho Mail
      signatureCore = `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse; line-height: 1.35; text-align: left;">
          <tr>
            <td valign="middle" style="padding-right: 16px; border-right: 2px solid ${emeraldHex};">
              ${logoHtml}
            </td>
            <td valign="middle" style="padding-left: 16px;">
              <div style="font-size: 14.5px; font-weight: 800; color: ${navyHex}; letter-spacing: -0.2px; line-height: 1.2;">
                ${fullDisplayName}
              </div>
              <div style="font-size: 11px; font-weight: 700; color: ${emeraldHex}; margin-top: 2px;">
                ${state.jobTitle} &bull; <strong style="color: ${navyHex};">${state.companyName}</strong>
              </div>
              ${
                state.department
                  ? `<div style="font-size: 9.5px; font-weight: 600; color: ${slateHex}; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2.5px;">
                      ${state.department}
                    </div>`
                  : ""
              }
              <div style="font-size: 10.5px; color: #334155; margin-top: 5px; line-height: 1.4;">
                <span style="color: ${emeraldHex}; font-weight: bold; margin-right: 4px;">M:</span>
                <a href="tel:${state.mobile.replace(/\s+/g, "")}" style="color: #0F172A; text-decoration: none; font-weight: 600;">${state.mobile}</a>
                &nbsp;&bull;&nbsp;
                <span style="color: ${sapphireHex}; font-weight: bold; margin-right: 4px;">E:</span>
                <a href="mailto:${state.email}" style="color: ${sapphireHex}; text-decoration: none; font-weight: 600;">${state.email}</a>
                &nbsp;&bull;&nbsp;
                <span style="color: ${emeraldHex}; font-weight: bold; margin-right: 4px;">W:</span>
                <a href="${destinationUrl}" target="_blank" style="color: #0F172A; text-decoration: none;">${state.website}</a>
              </div>
              ${
                state.location
                  ? `<div style="font-size: 10px; color: ${slateHex}; margin-top: 3px;">
                      <span style="color: ${accentHex}; font-weight: bold; margin-right: 4px;">HQ:</span>${state.location}
                    </div>`
                  : ""
              }
              ${linksRowHtml}
              ${ctaBannerHtml}
            </td>
          </tr>
        </table>
      `;
    } else {
      // Modern Card: Institutional framed card style with distinct header
      signatureCore = `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse; border: 1px solid #CBD5E1; border-radius: 8px; background-color: #FFFFFF; max-width: 540px;">
          <tr>
            <td style="background-color: ${navyHex}; padding: 8px 16px; border-radius: 7px 7px 0 0;">
              <table cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td valign="middle" style="color: #FFFFFF; font-size: 13px; font-weight: 800; letter-spacing: 0.5px;">
                    ${state.companyName}
                  </td>
                  <td valign="middle" align="right" style="color: #A7F3D0; font-size: 10px; font-weight: 600; letter-spacing: 1px;">
                    SOVEREIGN &bull; CAPITAL &bull; ADVISORY
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 14px 16px;">
              <table cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td valign="top">
                    <div style="font-size: 15px; font-weight: 800; color: ${navyHex};">${fullDisplayName}</div>
                    <div style="font-size: 11.5px; font-weight: 700; color: ${emeraldHex}; margin-top: 1px;">${state.jobTitle}</div>
                    <div style="font-size: 10.5px; color: ${slateHex}; margin-top: 1px;">${state.department}</div>
                  </td>
                  <td valign="top" align="right">
                    ${logoHtml}
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top: 10px; border-top: 1px solid #E2E8F0; margin-top: 8px;">
                    ${contactRowsHtml}
                    ${linksRowHtml}
                    ${ctaBannerHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    }

    // Disclaimer Footnote
    let footnoteHtml = "";
    if (state.showDisclaimer || state.showEcoNotice) {
      footnoteHtml = `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; border-collapse: collapse; max-width: 580px; margin-top: 12px; border-top: 1px solid #E2E8F0; padding-top: 8px;">
          ${
            state.showEcoNotice
              ? `
          <tr>
            <td style="font-size: 9px; color: #15803D; font-weight: 600; padding-bottom: 4px;">
              &#127793; STRATUM Sustainability: Please consider the environmental impact before printing this email transmission.
            </td>
          </tr>
          `
              : ""
          }
          ${
            state.showDisclaimer && state.disclaimerText
              ? `
          <tr>
            <td style="font-size: 8.5px; line-height: 1.35; color: #64748B; text-align: justify;">
              ${state.disclaimerText}
            </td>
          </tr>
          `
              : ""
          }
        </table>
      `;
    }

    return `
<!-- BEGIN STRATUM OFFICIAL EMAIL SIGNATURE -->
<div style="font-family: 'Segoe UI', Arial, Helvetica, sans-serif; font-size: 13px; color: #0F172A;">
  ${signatureCore}
  ${footnoteHtml}
</div>
<!-- END STRATUM OFFICIAL EMAIL SIGNATURE -->
    `.trim();
  };

  // Copy as rich HTML for direct paste into Gmail / Outlook
  const copyRichSignature = async () => {
    const html = generateEmailHtml(true);
    const plainText = `${state.fullName} | ${state.jobTitle}
${state.companyName} - ${state.department}
Mobile: ${state.mobile} | Email: ${state.email} | Web: ${state.website}
Location: ${state.location}
${state.showDisclaimer ? "\n" + state.disclaimerText : ""}`;

    try {
      if (typeof window !== "undefined" && navigator.clipboard && window.ClipboardItem) {
        const blobHtml = new Blob([html], { type: "text/html" });
        const blobText = new Blob([plainText], { type: "text/plain" });
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": blobHtml,
            "text/plain": blobText,
          }),
        ]);
        setCopyFeedback("Copied Rich Signature! Ready to paste into Gmail / Outlook (Ctrl+V)");
        setTimeout(() => setCopyFeedback(null), 3500);
        return;
      }
    } catch (e) {
      console.warn("ClipboardItem write failed, trying fallback...", e);
    }

    // Fallback: document.execCommand with hidden DOM node
    try {
      const container = document.createElement("div");
      container.innerHTML = html;
      container.style.position = "fixed";
      container.style.pointerEvents = "none";
      container.style.opacity = "0";
      document.body.appendChild(container);

      const range = document.createRange();
      range.selectNode(container);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      document.execCommand("copy");
      document.body.removeChild(container);

      setCopyFeedback("Copied Rich Signature! (Ready to paste)");
      setTimeout(() => setCopyFeedback(null), 3500);
    } catch (err) {
      // Plain text fallback
      navigator.clipboard.writeText(html);
      setCopyFeedback("Copied HTML Source to Clipboard!");
      setTimeout(() => setCopyFeedback(null), 3500);
    }
  };

  const copyRawHtml = () => {
    const html = generateEmailHtml(false);
    navigator.clipboard.writeText(html);
    setCopyFeedback("Raw HTML code copied to clipboard!");
    setTimeout(() => setCopyFeedback(null), 3000);
  };

  const copyPlainText = () => {
    const plainText = `
${state.honorific ? state.honorific + " " : ""}${state.fullName}${state.showPronouns ? " " + state.pronouns : ""}
${state.jobTitle}
${state.department} | ${state.companyName}
----------------------------------------
Mobile: ${state.mobile}${state.showDirectPhone && state.directPhone ? " | Direct: " + state.directPhone : ""}
Email: ${state.email}
Website: ${state.website}
HQ: ${state.location}
${state.showLinkedin ? "LinkedIn: " + state.linkedinUrl + "\n" : ""}${
      state.showCalendar ? "Book Briefing: " + state.calendarUrl + "\n" : ""
    }${state.showCta ? "\n" + state.ctaText + " (" + state.ctaUrl + ")\n" : ""}
${state.showEcoNotice ? "\n🌱 Please consider the environment before printing this email.\n" : ""}
${state.showDisclaimer ? "\n" + state.disclaimerText : ""}
    `.trim();

    navigator.clipboard.writeText(plainText);
    setCopyFeedback("Plain text signature copied!");
    setTimeout(() => setCopyFeedback(null), 3000);
  };

  const downloadHtmlFile = () => {
    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>STRATUM Research Email Signature - ${state.fullName}</title>
</head>
<body style="font-family: Arial, sans-serif; padding: 24px;">
${generateEmailHtml(false)}
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `stratum-signature-${state.fullName.toLowerCase().replace(/\s+/g, "-")}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Generate and download high-resolution 2x Retina PNG image for Zoho Mail / Outlook footers
  const downloadSignatureAsPng = async (withDisclaimer = false, transparent = false) => {
    try {
      setCopyFeedback("Generating high-resolution PNG image...");

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        alert("Canvas rendering is not supported on this device.");
        return;
      }

      const scale = 2; // 2x Retina sharpness
      const width = 620;

      // Calculate dynamic height based on variant
      const isCompact = state.layoutVariant === "compact";
      let baseHeight = isCompact ? 140 : 175;
      if (state.layoutVariant === "modern-card") baseHeight = 185;

      const disclaimerSectionHeight = withDisclaimer && state.showDisclaimer ? 120 : 0;
      const totalHeight = baseHeight + disclaimerSectionHeight;

      canvas.width = width * scale;
      canvas.height = totalHeight * scale;
      ctx.scale(scale, scale);

      // Render crisp Background
      if (!transparent) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, totalHeight);
        ctx.strokeStyle = "#E2E8F0";
        ctx.lineWidth = 1;
        ctx.strokeRect(0.5, 0.5, width - 1, totalHeight - 1);
      }

      // Load Logo Image Asset
      const logoSrc =
        state.logoType === "wordmark"
          ? "/images/logo/stratLogo.jpeg"
          : "/images/logo/stratfavicon.png";

      const logoImg = new window.Image();
      logoImg.crossOrigin = "anonymous";
      logoImg.src = logoSrc;

      await new Promise((resolve) => {
        if (logoImg.complete && logoImg.naturalWidth > 0) {
          resolve(true);
        } else {
          logoImg.onload = () => resolve(true);
          logoImg.onerror = () => resolve(false);
        }
      });

      const navy = "#002B49";
      const emerald = "#167D3C";
      const sapphire = "#004B87";
      const slate = "#64748B";

      const paddingX = 20;
      const startY = 18;

      let textStartX = 112;

      // Draw Logo
      if (state.logoType === "wordmark") {
        const logoW = 155;
        const logoH = Math.round(logoW * (360 / 1316));
        ctx.drawImage(logoImg, paddingX, startY + 12, logoW, logoH);
        textStartX = paddingX + logoW + 20;
      } else if (state.logoType === "emblem") {
        const emblemW = 66;
        const emblemH = Math.round(emblemW * (1034 / 962));
        ctx.drawImage(logoImg, paddingX, startY + 4, emblemW, emblemH);
        textStartX = paddingX + emblemW + 18;
      } else {
        // Combo
        const emblemW = 42;
        const emblemH = Math.round(emblemW * (1034 / 962));
        ctx.drawImage(logoImg, paddingX, startY + 10, emblemW, emblemH);
        ctx.fillStyle = navy;
        ctx.font = "800 13px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("STRATUM", paddingX + emblemW + 8, startY + 24);
        ctx.fillStyle = emerald;
        ctx.font = "bold 7px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("RESEARCH & ADVISORY", paddingX + emblemW + 8, startY + 36);
        textStartX = paddingX + emblemW + 115;
      }

      // Vertical Divider Accent
      ctx.fillStyle = emerald;
      ctx.fillRect(textStartX - 10, startY, 2, baseHeight - 36);

      // 1. Full Name
      const fullDisplayName = `${state.honorific ? state.honorific + " " : ""}${state.fullName}${
        state.showPronouns && state.pronouns ? " " + state.pronouns : ""
      }`;
      ctx.fillStyle = navy;
      ctx.font = "bold 15px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(fullDisplayName, textStartX, startY + 16);

      // 2. Job Title & Company
      ctx.fillStyle = emerald;
      ctx.font = "bold 11px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(`${state.jobTitle} • ${state.companyName}`, textStartX, startY + 33);

      // 3. Practice / Tagline
      if (state.department) {
        ctx.fillStyle = slate;
        ctx.font = "600 9.5px 'Segoe UI', Arial, sans-serif";
        ctx.fillText(state.department.toUpperCase(), textStartX, startY + 49);
      }

      // 4. Contact Row (Mobile, Email, Website)
      const contactY = startY + 70;
      let curX = textStartX;

      // Mobile
      ctx.fillStyle = emerald;
      ctx.font = "bold 10px 'Segoe UI', Arial, sans-serif";
      ctx.fillText("M: ", curX, contactY);
      curX += 17;
      ctx.fillStyle = "#0F172A";
      ctx.font = "600 10px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(state.mobile, curX, contactY);
      curX += ctx.measureText(state.mobile).width + 6;

      // Bullet
      ctx.fillStyle = "#94A3B8";
      ctx.fillText("•", curX, contactY);
      curX += 9;

      // Email
      ctx.fillStyle = sapphire;
      ctx.font = "bold 10px 'Segoe UI', Arial, sans-serif";
      ctx.fillText("E: ", curX, contactY);
      curX += 15;
      ctx.fillStyle = sapphire;
      ctx.font = "600 10px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(state.email, curX, contactY);
      curX += ctx.measureText(state.email).width + 6;

      // Bullet
      ctx.fillStyle = "#94A3B8";
      ctx.fillText("•", curX, contactY);
      curX += 9;

      // Website
      ctx.fillStyle = emerald;
      ctx.font = "bold 10px 'Segoe UI', Arial, sans-serif";
      ctx.fillText("W: ", curX, contactY);
      curX += 17;
      ctx.fillStyle = "#0F172A";
      ctx.font = "500 10px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(state.website, curX, contactY);

      // 5. Location Row
      if (state.location) {
        const locY = contactY + 16;
        ctx.fillStyle = slate;
        ctx.font = "500 9.5px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("HQ: " + state.location, textStartX, locY);
      }

      // Legal Disclaimer if requested
      if (withDisclaimer && state.showDisclaimer && state.disclaimerText) {
        const discStartY = baseHeight - 8;
        ctx.strokeStyle = "#E2E8F0";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(paddingX, discStartY);
        ctx.lineTo(width - paddingX, discStartY);
        ctx.stroke();

        if (state.showEcoNotice) {
          ctx.fillStyle = "#15803D";
          ctx.font = "600 8.5px 'Segoe UI', Arial, sans-serif";
          ctx.fillText(
            "🌱 STRATUM Sustainability: Please consider environmental impact before printing this email.",
            paddingX,
            discStartY + 14
          );
        }

        ctx.fillStyle = "#64748B";
        ctx.font = "8px 'Segoe UI', Arial, sans-serif";

        const maxWidth = width - paddingX * 2;
        const words = state.disclaimerText.split(" ");
        let line = "";
        let lineY = discStartY + (state.showEcoNotice ? 27 : 15);
        const lineHeight = 11;

        for (let i = 0; i < words.length; i++) {
          const testLine = line + words[i] + " ";
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && i > 0) {
            ctx.fillText(line, paddingX, lineY);
            line = words[i] + " ";
            lineY += lineHeight;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, paddingX, lineY);
      }

      // Export as Blob and trigger instant download
      canvas.toBlob((blob) => {
        if (!blob) {
          alert("Could not generate image. Please try again.");
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const filename = withDisclaimer
          ? "stratum-signature-with-disclaimer.png"
          : "stratum-signature-compact.png";
        a.download = filename;
        a.href = url;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setCopyFeedback(`Downloaded ${filename} (Ready for Zoho Mail)!`);
        setTimeout(() => setCopyFeedback(null), 4000);
      }, "image/png");
    } catch (err) {
      console.error("Failed to generate signature image:", err);
      alert("Error generating signature PNG. Please try again.");
    }
  };

  const resetDisclaimer = () => {
    setState((prev) => ({ ...prev, disclaimerText: DEFAULT_DISCLAIMER }));
  };

  return (
    <section id="email-signature-studio" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold tracking-wide uppercase border border-emerald-200">
            <Mail className="size-3.5 text-emerald-700" /> Executive Communication Tool
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            STRATUM High-Fidelity Email Signature Studio
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Generate and customize brand-compliant signatures for Zoho Mail, Gmail, Outlook, and Apple Mail with 1-click high-resolution PNG image download and legal disclaimer.
          </p>
        </div>

        {/* Quick Actions in Header */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => downloadSignatureAsPng(false)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 font-bold text-xs transition-all shadow-md active:scale-95 shrink-0"
            title="Download crisp 2x PNG image to attach or insert in Zoho Mail signature"
          >
            <Download className="size-3.5 text-emerald-300" />
            <span>Download PNG (Zoho Mail)</span>
          </button>
          <button
            onClick={copyRichSignature}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#002B49] text-white hover:bg-[#003B64] font-semibold text-xs transition-all shadow-md active:scale-95 shrink-0"
          >
            <Copy className="size-3.5 text-emerald-400" />
            <span>Copy for Gmail / Outlook</span>
          </button>
        </div>
      </div>

      {/* Preset Switcher Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-primary" /> Instant Role Presets (Quick Load)
          </span>
          <span className="text-[11px] text-slate-500">Click any preset to prefill or customize freely below</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {Object.entries(PRESET_PROFILES).map(([key, p]) => (
            <button
              key={key}
              onClick={() => handlePresetSelect(key)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activePreset === key
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm ring-2 ring-primary/20"
                  : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
              }`}
            >
              <div className="font-bold text-xs truncate">{p.label}</div>
              <div
                className={`text-[10.5px] truncate mt-0.5 ${
                  activePreset === key ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {p.fullName}
              </div>
              <div
                className={`text-[9.5px] font-mono mt-1 ${
                  activePreset === key ? "text-emerald-300" : "text-emerald-700"
                }`}
              >
                {p.roleSummary}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Toast Notification Banner */}
      {copyFeedback && (
        <div className="bg-emerald-500 text-white px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0 text-white" />
            <span>{copyFeedback}</span>
          </div>
          <button
            onClick={() => setCopyFeedback(null)}
            className="text-white/80 hover:text-white text-xs underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Studio Grid: Controls on Left, Live Mock Email on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Controls & Form Fields (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card: Personal & Role Details */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-xs font-bold text-slate-900">
              <User className="size-4 text-primary" /> 1. Identity &amp; Title
            </div>

            <div className="grid grid-cols-4 gap-3">
              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Title</label>
                <input
                  type="text"
                  value={state.honorific}
                  onChange={(e) => setState({ ...state, honorific: e.target.value })}
                  placeholder="Dr."
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div className="col-span-3 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={state.fullName}
                  onChange={(e) => setState({ ...state, fullName: e.target.value })}
                  placeholder="David Mandela"
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-700">Job Title / Designation</label>
              <input
                type="text"
                value={state.jobTitle}
                onChange={(e) => setState({ ...state, jobTitle: e.target.value })}
                placeholder="Managing Director & Head of Research"
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-700">Practice Area / Department</label>
              <input
                type="text"
                value={state.department}
                onChange={(e) => setState({ ...state, department: e.target.value })}
                placeholder="Sovereign Advisory & Macro Intelligence"
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Company Name</label>
                <input
                  type="text"
                  value={state.companyName}
                  onChange={(e) => setState({ ...state, companyName: e.target.value })}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold text-slate-700">Pronouns</label>
                  <label className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.showPronouns}
                      onChange={(e) => setState({ ...state, showPronouns: e.target.checked })}
                      className="rounded text-primary size-3"
                    />
                    <span className="text-[10px] text-slate-500">Show</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={state.pronouns}
                  onChange={(e) => setState({ ...state, pronouns: e.target.value })}
                  placeholder="(He/Him)"
                  disabled={!state.showPronouns}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Card: Contact Coordinates */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-xs font-bold text-slate-900">
              <Phone className="size-4 text-emerald-600" /> 2. Contact Coordinates
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-700">Email Address</label>
              <input
                type="email"
                value={state.email}
                onChange={(e) => setState({ ...state, email: e.target.value })}
                placeholder="name@stratumresearch.com"
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Mobile Phone</label>
                <input
                  type="text"
                  value={state.mobile}
                  onChange={(e) => setState({ ...state, mobile: e.target.value })}
                  placeholder="+254 (0) 700 000 000"
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold text-slate-700">Direct / Desk</label>
                  <label className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.showDirectPhone}
                      onChange={(e) => setState({ ...state, showDirectPhone: e.target.checked })}
                      className="rounded text-primary size-3"
                    />
                    <span className="text-[10px] text-slate-500">Show</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={state.directPhone}
                  onChange={(e) => setState({ ...state, directPhone: e.target.value })}
                  placeholder="+254 (0) 20 794 6000"
                  disabled={!state.showDirectPhone}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Website</label>
                <input
                  type="text"
                  value={state.website}
                  onChange={(e) => setState({ ...state, website: e.target.value })}
                  placeholder="www.stratumresearch.com"
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Location / Hubs</label>
                <input
                  type="text"
                  value={state.location}
                  onChange={(e) => setState({ ...state, location: e.target.value })}
                  placeholder="Nairobi HQ • London • Kigali"
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Card: Links & Extras */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-xs font-bold text-slate-900">
              <Globe className="size-4 text-primary" /> 3. Social, Calendar &amp; Campaign Banner
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-slate-700">LinkedIn Profile Link</label>
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.showLinkedin}
                    onChange={(e) => setState({ ...state, showLinkedin: e.target.checked })}
                    className="rounded text-primary size-3"
                  />
                  <span className="text-[10px] text-slate-500">Include</span>
                </label>
              </div>
              <input
                type="text"
                value={state.linkedinUrl}
                onChange={(e) => setState({ ...state, linkedinUrl: e.target.value })}
                disabled={!state.showLinkedin}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-slate-700">Calendly / Meeting Link</label>
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.showCalendar}
                    onChange={(e) => setState({ ...state, showCalendar: e.target.checked })}
                    className="rounded text-primary size-3"
                  />
                  <span className="text-[10px] text-slate-500">Include</span>
                </label>
              </div>
              <input
                type="text"
                value={state.calendarUrl}
                onChange={(e) => setState({ ...state, calendarUrl: e.target.value })}
                placeholder="https://calendly.com/your-name"
                disabled={!state.showCalendar}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            {/* Campaign Call-to-Action */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-slate-700">Report / Campaign Banner CTA</label>
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.showCta}
                    onChange={(e) => setState({ ...state, showCta: e.target.checked })}
                    className="rounded text-primary size-3"
                  />
                  <span className="text-[10px] text-slate-500">Include</span>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={state.ctaText}
                  onChange={(e) => setState({ ...state, ctaText: e.target.value })}
                  placeholder="e.g. Access 2026 Outlook →"
                  disabled={!state.showCta}
                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <input
                  type="text"
                  value={state.ctaUrl}
                  onChange={(e) => setState({ ...state, ctaUrl: e.target.value })}
                  placeholder="https://stratumresearch.com/..."
                  disabled={!state.showCta}
                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Card: Style & Layout Customizer */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-xs font-bold text-slate-900">
              <Sliders className="size-4 text-primary" /> 4. Layout &amp; Logo Settings
            </div>

            {/* Layout Variant */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-700">Layout Format</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "executive", name: "Institutional (Classic)" },
                  { id: "horizontal-bar", name: "Dual-Bar Accent" },
                  { id: "modern-card", name: "Executive Box Card" },
                  { id: "compact", name: "Compact Minimalist" },
                ].map((layout) => (
                  <button
                    key={layout.id}
                    onClick={() => setState({ ...state, layoutVariant: layout.id as any })}
                    className={`py-2 px-2.5 rounded-lg border text-left text-xs font-medium transition-all ${
                      state.layoutVariant === layout.id
                        ? "bg-primary text-white border-primary shadow-xs font-bold"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {layout.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Logo Style */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-700">Logo Asset Selection</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "wordmark", name: "Full Wordmark" },
                  { id: "emblem", name: "Africa Emblem" },
                  { id: "combo", name: "Emblem + Text" },
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setState({ ...state, logoType: l.id as any })}
                    className={`py-1.5 px-2 rounded-lg border text-center text-xs font-medium transition-all ${
                      state.logoType === l.id
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs font-bold"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Accent Theme */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-700">Brand Color Highlight</label>
              <div className="flex gap-2">
                {[
                  { id: "navy", name: "Midnight Navy", color: "#002B49" },
                  { id: "emerald", name: "Pan-African Emerald", color: "#167D3C" },
                  { id: "sapphire", name: "Sapphire Blue", color: "#004B87" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setState({ ...state, accentColor: c.id as any })}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-xs font-medium transition-all ${
                      state.accentColor === c.id
                        ? "border-slate-900 bg-slate-100 font-bold"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className="size-3 rounded-full shrink-0 border border-black/10"
                      style={{ backgroundColor: c.color }}
                    />
                    <span className="truncate text-[11px]">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Base Asset URL */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-slate-700">
                  Image Host URL (Domain Prefix)
                </label>
                <span className="text-[10px] text-slate-400">For external email clients</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentOrigin && (
                  <button
                    type="button"
                    onClick={() => setState({ ...state, baseAssetUrl: currentOrigin })}
                    className={`px-2 py-0.5 rounded-md text-[10.5px] border transition-colors ${
                      state.baseAssetUrl === currentOrigin
                        ? "bg-slate-900 text-white border-slate-900 font-bold"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    Localhost ({currentOrigin})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setState({ ...state, baseAssetUrl: "https://stratumresearch.com" })}
                  className={`px-2 py-0.5 rounded-md text-[10.5px] border transition-colors ${
                    state.baseAssetUrl === "https://stratumresearch.com"
                      ? "bg-slate-900 text-white border-slate-900 font-bold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  stratumresearch.com (Prod)
                </button>
              </div>
              <input
                type="text"
                value={state.baseAssetUrl}
                onChange={(e) => setState({ ...state, baseAssetUrl: e.target.value })}
                placeholder="https://stratumresearch.com"
                className="w-full px-2.5 py-1.5 text-xs font-mono rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <p className="text-[10px] text-slate-500">
                In-browser preview always loads local assets. For copied signatures sent to external recipients, this host domain prefix will be used.
              </p>
            </div>
          </div>

          {/* Card: Legal Disclaimer & Compliance */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Shield className="size-4 text-primary" /> 5. Institutional Disclaimer &amp; Compliance
              </div>
              <button
                onClick={resetDisclaimer}
                className="text-[10px] text-primary hover:underline flex items-center gap-1"
              >
                <RefreshCw className="size-2.5" /> Reset Standard
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.showDisclaimer}
                    onChange={(e) => setState({ ...state, showDisclaimer: e.target.checked })}
                    className="rounded text-primary size-3.5"
                  />
                  <span className="text-xs font-semibold text-slate-800">Include Legal Disclaimer</span>
                </label>
                <span className="text-[10px] text-slate-500 font-mono">Privileged Communication</span>
              </div>

              <textarea
                rows={4}
                value={state.disclaimerText}
                onChange={(e) => setState({ ...state, disclaimerText: e.target.value })}
                disabled={!state.showDisclaimer}
                className="w-full p-2.5 text-[11px] leading-relaxed font-sans rounded-lg border border-slate-200 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.showEcoNotice}
                  onChange={(e) => setState({ ...state, showEcoNotice: e.target.checked })}
                  className="rounded text-emerald-600 size-3.5"
                />
                <span className="text-xs font-medium text-slate-700 flex items-center gap-1">
                  <Leaf className="size-3 text-emerald-600" /> Eco Green Notice
                </span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.showSecurityBadge}
                  onChange={(e) => setState({ ...state, showSecurityBadge: e.target.checked })}
                  className="rounded text-primary size-3.5"
                />
                <span className="text-xs font-medium text-slate-700 flex items-center gap-1">
                  <Shield className="size-3 text-primary" /> Verified Sender Badge
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Interactive Preview & Export Deck (7 cols) */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-8">
          {/* Action Deck Toolbar */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setActiveTab("visual")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "visual"
                    ? "bg-white text-primary shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Eye className="size-3.5" /> Live Preview
              </button>
              <button
                onClick={() => setActiveTab("html")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "html"
                    ? "bg-white text-primary shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileCode className="size-3.5" /> HTML Code
              </button>
              <button
                onClick={() => setActiveTab("guide")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "guide"
                    ? "bg-white text-primary shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <HelpCircle className="size-3.5" /> Setup Guide
              </button>
            </div>

            {/* Quick Export Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => downloadSignatureAsPng(false)}
                title="Download high-resolution PNG image ready to insert into Zoho Mail footer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 font-bold text-xs transition-all shadow-sm active:scale-95"
              >
                <ImageIcon className="size-3.5 text-emerald-300" />
                <span>Download PNG (Zoho Mail)</span>
              </button>

              <button
                onClick={() => downloadSignatureAsPng(true)}
                title="Download high-resolution PNG with full legal disclaimer footnote"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 font-semibold text-xs transition-colors"
              >
                <Download className="size-3.5 text-slate-500" />
                <span>PNG + Disclaimer</span>
              </button>

              <button
                onClick={copyRichSignature}
                title="Copy formatted signature to paste directly into Gmail or Outlook"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#002B49] text-white hover:bg-[#003B64] font-semibold text-xs transition-all shadow-sm active:scale-95"
              >
                <Copy className="size-3.5 text-emerald-400" />
                <span>Copy Rich HTML</span>
              </button>

              <button
                onClick={downloadHtmlFile}
                title="Download as stratum-signature.html"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 font-medium text-xs transition-colors"
              >
                <FileCode className="size-3.5 text-slate-500" />
                <span>HTML</span>
              </button>
            </div>
          </div>

          {/* TAB 1: VISUAL EMAIL CLIENT MOCK */}
          {activeTab === "visual" && (
            <div className="space-y-4">
              {/* Preview Surface Selector */}
              <div className="flex items-center justify-between text-xs px-1">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Info className="size-3.5 text-slate-400" /> Rendered in real-time with inline styles
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-[11px]">Preview Canvas:</span>
                  <div className="flex rounded-lg bg-slate-100 p-0.5 text-[11px]">
                    <button
                      onClick={() => setPreviewBg("white")}
                      className={`px-2 py-0.5 rounded-md font-medium transition-all ${
                        previewBg === "white"
                          ? "bg-white text-slate-900 shadow-xs font-bold"
                          : "text-slate-600"
                      }`}
                    >
                      White
                    </button>
                    <button
                      onClick={() => setPreviewBg("slate")}
                      className={`px-2 py-0.5 rounded-md font-medium transition-all ${
                        previewBg === "slate"
                          ? "bg-white text-slate-900 shadow-xs font-bold"
                          : "text-slate-600"
                      }`}
                    >
                      Light Gray
                    </button>
                    <button
                      onClick={() => setPreviewBg("navy")}
                      className={`px-2 py-0.5 rounded-md font-medium transition-all ${
                        previewBg === "navy"
                          ? "bg-white text-slate-900 shadow-xs font-bold"
                          : "text-slate-600"
                      }`}
                    >
                      Navy
                    </button>
                  </div>
                </div>
              </div>

              {/* Mock Desktop Email Composition Window */}
              <div className="bg-white rounded-2xl border border-slate-300/80 shadow-xl overflow-hidden font-sans">
                {/* Email Client Window Header */}
                <div className="bg-slate-100/90 border-b border-slate-200/90 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-rose-400/80" />
                    <div className="size-3 rounded-full bg-amber-400/80" />
                    <div className="size-3 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-xs font-bold text-slate-700">
                      New Message — STRATUM Executive Mail
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">Outlook / Gmail Preview</div>
                </div>

                {/* Email Metadata Fields */}
                <div className="px-5 py-3 border-b border-slate-100 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-semibold w-12 text-right">To:</span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium text-[11px]">
                      investor-relations@globalfund.com
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium text-[11px]">
                      partners@capitaladvisory.org
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-semibold w-12 text-right">Subject:</span>
                    <span className="text-slate-800 font-semibold">
                      STRATUM Executive Intelligence Briefing — East Africa Consumer Telemetry
                    </span>
                  </div>
                </div>

                {/* Email Body Content Simulation */}
                <div
                  className={`p-6 sm:p-8 space-y-6 transition-colors ${
                    previewBg === "slate"
                      ? "bg-slate-50/80 text-slate-900"
                      : previewBg === "navy"
                      ? "bg-[#001D33] text-white"
                      : "bg-white text-slate-900"
                  }`}
                >
                  {/* Sample Greeting & Context */}
                  <div className="space-y-3 text-xs leading-relaxed opacity-85">
                    <p>Dear Colleagues &amp; Investment Committee Members,</p>
                    <p>
                      Please find our proprietary telemetry index covering wholesale consumer velocity and foreign exchange liquidity across Kenya, Tanzania, and Rwanda for the current trading window.
                    </p>
                    <p>
                      Our deal desk remains at your disposal should you require tailored sector deep-dives.
                    </p>
                    <p className="pt-2 font-medium">Warm regards,</p>
                  </div>

                  {/* LIVE EMAIL SIGNATURE CANVAS */}
                  <div className="pt-4 border-t border-slate-200/60 overflow-x-auto">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: generateEmailHtml(false),
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Instructions Callout under preview */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs text-slate-600">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Ready for instant copy &amp; paste</div>
                  <p>
                    Clicking <strong>&ldquo;Copy Signature&rdquo;</strong> puts both formatted rich HTML tables and plain text onto your clipboard. Open Gmail or Outlook settings and press <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono text-[10px]">Ctrl+V</kbd> (<kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono text-[10px]">Cmd+V</kbd> on Mac).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HTML CODE VIEWER */}
          {activeTab === "html" && (
            <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 border border-slate-800 shadow-lg space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400 font-bold flex items-center gap-2">
                  <FileCode className="size-4 text-emerald-400" /> Email-Safe Clean HTML Output
                </span>
                <button
                  onClick={copyRawHtml}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 font-sans font-bold text-xs flex items-center gap-1.5"
                >
                  <Copy className="size-3.5" /> Copy Code
                </button>
              </div>

              <div className="max-h-[500px] overflow-y-auto rounded-lg bg-black/40 p-4 leading-relaxed text-[11px] text-slate-300">
                <pre className="whitespace-pre-wrap">{generateEmailHtml(false)}</pre>
              </div>

              <div className="text-[11px] text-slate-400 font-sans flex items-center gap-2 pt-1">
                <Shield className="size-3.5 text-emerald-400" />
                All styles are strictly inlined using tables and standard web safe fonts for full compatibility with Outlook 2016-2024, Gmail, and iOS Mail.
              </div>
            </div>
          )}

          {/* TAB 3: STEP-BY-STEP SETUP GUIDE */}
          {activeTab === "guide" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="size-4 text-primary" /> How to install your STRATUM Email Signature
                </h3>
                <p className="text-xs text-slate-600">
                  Follow these step-by-step instructions for your preferred email client.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Zoho Mail Guide (Featured for User) */}
                <div className="border-2 border-emerald-500/50 rounded-xl p-4 bg-emerald-50/40 space-y-2.5">
                  <div className="font-bold text-slate-900 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="size-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px] font-mono">★</span>
                      <span>Zoho Mail (Free &amp; Workplace) — Attach Signature Image</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Recommended for You
                    </span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-slate-700 pl-1 leading-relaxed">
                    <li>Click the green <strong>&ldquo;Download PNG (Zoho Mail)&rdquo;</strong> button above to save your crisp 2x retina signature image (<code>stratum-signature-compact.png</code>).</li>
                    <li>Log into <strong>Zoho Mail</strong> (mail.zoho.com) and click the <strong>Settings (gear ⚙️)</strong> icon in the top right.</li>
                    <li>In the left settings panel, navigate to <strong>Signatures</strong> (under <em>Compose</em> or <em>Mail Accounts</em>).</li>
                    <li>Click <strong>+ Add Signature</strong> (or the <strong>+</strong> button) and name it &ldquo;STRATUM Compact&rdquo;.</li>
                    <li>In the signature text editor toolbar, click the <strong>Insert Image (🖼️)</strong> icon and upload your downloaded <code>stratum-signature-compact.png</code>.</li>
                    <li><em>Pro-Tip:</em> Click on the inserted image, click the <strong>Insert Link (🔗)</strong> icon, and enter <code>https://stratumresearchltd.com</code> so recipients can click directly through to your website!</li>
                    <li>Under &ldquo;Associate Signature&rdquo;, select your email address and assign this signature for both <strong>New Emails</strong> and <strong>Replies/Forwards</strong>.</li>
                    <li>Click <strong>Save</strong>. When you compose any email, your signature image will automatically appear in the footer.</li>
                  </ol>
                </div>

                {/* Gmail Guide */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-2">
                    <span className="size-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-[11px] font-mono">1</span>
                    Google Gmail (Web)
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 pl-1">
                    <li>Click <strong>&ldquo;Copy Signature&rdquo;</strong> button above.</li>
                    <li>Open Gmail, click the <strong>Settings gear ⚙️</strong> in the top right, then <strong>&ldquo;See all settings&rdquo;</strong>.</li>
                    <li>Scroll down to the <strong>&ldquo;Signature&rdquo;</strong> section and click <strong>&ldquo;+ Create new&rdquo;</strong> (name it &ldquo;STRATUM Official&rdquo;).</li>
                    <li>Click in the signature text box and press <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong> on Mac) to paste.</li>
                    <li>Under &ldquo;Signature defaults&rdquo;, select your new signature for <em>For new emails use</em> and <em>On reply/forward use</em>.</li>
                    <li>Scroll to the bottom and click <strong>Save Changes</strong>.</li>
                  </ol>
                </div>

                {/* Outlook Guide */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-2">
                    <span className="size-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[11px] font-mono">2</span>
                    Microsoft Outlook (Windows, Mac &amp; Web)
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 pl-1">
                    <li>Click <strong>&ldquo;Copy Signature&rdquo;</strong> above.</li>
                    <li>In Outlook, click <strong>File &rarr; Options &rarr; Mail &rarr; Signatures</strong> (or click <strong>Settings ⚙️ &rarr; Accounts &rarr; Signatures</strong> in the new Outlook/Web).</li>
                    <li>Click <strong>New</strong>, give it a name like &ldquo;Stratum Executive&rdquo;.</li>
                    <li>In the &ldquo;Edit signature&rdquo; box, press <strong>Ctrl+V</strong> (Cmd+V on Mac) to paste.</li>
                    <li>Set it as the default for New Messages and Replies/Forwards, then click <strong>OK</strong>.</li>
                  </ol>
                </div>

                {/* Apple Mail */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-2">
                    <span className="size-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[11px] font-mono">3</span>
                    Apple Mail (macOS)
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 pl-1">
                    <li>Click <strong>&ldquo;Copy Signature&rdquo;</strong> above.</li>
                    <li>Open Apple Mail &rarr; click <strong>Mail</strong> in the menu bar &rarr; <strong>Settings... &rarr; Signatures</strong>.</li>
                    <li>Select your STRATUM account in the left column and click <strong>+</strong> to add a new signature.</li>
                    <li><strong>Important:</strong> Uncheck the box that says <em>&ldquo;Always match my default message font&rdquo;</em>.</li>
                    <li>Paste your copied signature into the box (Cmd+V).</li>
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
