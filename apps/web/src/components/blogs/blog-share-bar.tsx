"use client";

import React, { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function BlogShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-4 border-y border-border">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <Share2 className="size-4 text-[#004B87]" />
        <span>Share this essay: <span className="text-foreground hidden sm:inline">{title}</span></span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-border bg-background hover:border-[#004B87] text-xs font-semibold text-foreground transition-colors cursor-pointer"
      >
        {copied ? <Check className="size-3.5 text-[#167D3C]" /> : <Copy className="size-3.5 text-[#004B87]" />}
        <span>{copied ? "Link Copied" : "Copy Article Link"}</span>
      </button>
    </div>
  );
}
