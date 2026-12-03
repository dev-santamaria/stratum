"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Vote } from "lucide-react";

interface PollChoice {
  id: string;
  label: string;
  color: string;
}

const CHOICES: PollChoice[] = [
  { id: "mobile-money", label: "Mobile Money (M-Pesa / Airtel Money)", color: "#167D3C" },
  { id: "cash", label: "Physical Cash (Coins & Small Notes)", color: "#002B49" },
  { id: "tap-qr", label: "Tap-to-Pay / Merchant QR", color: "#004B87" },
  { id: "credit", label: "Merchant Credit / Monthly Tab", color: "#52657A" },
];

/**
 * Interactive community pulse poll preview on the Homepage.
 * Honest labeling: clearly discloses live community pulse (no fabricated vote counts).
 */
export function HomePollWidget() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleVote = () => {
    if (!selectedId) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-card border border-border border-t-[3px] border-t-[#167D3C] p-7 sm:p-8 space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Vote className="size-4 text-[#167D3C]" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#004B87]">
            Stratum Polls &bull; Open Community Pulse
          </span>
        </div>
        <span className="font-mono text-xs text-muted-foreground">STR-POL-2026-00001</span>
      </div>

      <div className="space-y-2">
        <h3 className="editorial-serif text-xl sm:text-2xl font-semibold text-foreground leading-snug">
          Which payment method do you most frequently use for daily neighborhood kiosk or duka purchases under KES 500?
        </h3>
        <p className="text-sm text-muted-foreground">
          East Africa Consumer &amp; Retail Pulse &bull; Wave 1 (Public Preview)
        </p>
      </div>

      {!submitted ? (
        <div className="space-y-2.5">
          {CHOICES.map((choice) => {
            const isSelected = selectedId === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => setSelectedId(choice.id)}
                className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? "border-[#004B87] bg-[#EEF4F9] text-[#002B49]"
                    : "border-border bg-background hover:border-[#004B87]/50 text-foreground"
                }`}
              >
                <span className="text-sm font-medium">{choice.label}</span>
                <span
                  className={`size-4 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected ? "border-[#004B87] bg-[#004B87]" : "border-slate-300"
                  }`}
                >
                  {isSelected && <span className="size-1.5 rounded-full bg-white" />}
                </span>
              </button>
            );
          })}

          <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              disabled={!selectedId}
              onClick={handleVote}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#002B49] hover:bg-[#004B87] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Record Response</span>
              <ArrowRight className="size-4" />
            </button>
            <Link
              href="/polls"
              className="text-sm font-semibold text-[#004B87] hover:underline inline-flex items-center gap-1"
            >
              <span>All Open Polls</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-[#F4F7FA] border border-border flex items-start gap-3">
            <CheckCircle2 className="size-5 text-[#167D3C] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                Thank you — your selection has been recorded locally for this preview.
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You selected:{" "}
                <strong className="text-foreground">
                  {CHOICES.find((c) => c.id === selectedId)?.label}
                </strong>
                . Weighted demographic distributions are published once Wave 1 closes and clears statistical calibration.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSelectedId(null);
              }}
              className="text-xs font-medium text-muted-foreground hover:text-foreground underline cursor-pointer"
            >
              Change selection
            </button>
            <Link
              href="/polls"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004B87] hover:underline"
            >
              <span>Explore Stratum Polls Hub</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
