"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroActions() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ink)] transition-opacity duration-200 hover:opacity-90 active:translate-y-px"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Send an email</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy email address ${PROFILE.email}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--control-border)] bg-[var(--surface-raised)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] active:translate-y-px"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Copied {PROFILE.email}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              <span>Copy address</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-1">
        {PROFILE.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[var(--text-muted)] underline decoration-[var(--line)] underline-offset-4 transition-colors duration-200 hover:text-[var(--text)] hover:decoration-[var(--text)]"
          >
            <span>{social.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
