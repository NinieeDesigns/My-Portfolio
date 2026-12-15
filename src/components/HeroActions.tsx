"use client";

import React, { useState } from "react";
import { ArrowDownRight, Check, Copy, ExternalLink, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function HeroActions() {
  const [copied, setCopied] = useState(false);
  const { triggerTick } = useThemeAndSound();

  const handleCopy = () => {
    triggerTick();
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#work"
          onClick={triggerTick}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>See selected work</span>
          <ArrowDownRight className="h-4 w-4" />
        </a>

        <a
          href={`mailto:${PROFILE.email}`}
          onClick={triggerTick}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-4 py-2.5 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[var(--accent)]"
        >
          <Mail className="h-4 w-4 text-[var(--accent)]" />
          <span>Get in touch</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/50 px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span className="text-[var(--text)]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy email</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {PROFILE.socials
          .filter((s) => s.external)
          .map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={triggerTick}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <span>{social.label}</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          ))}
      </div>
    </div>
  );
}
