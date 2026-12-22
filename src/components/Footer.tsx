"use client";

import React, { useState } from "react";
import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LiveClock } from "./LiveClock";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const { openEmailCompose } = useThemeAndSound();

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer className="bg-[var(--bg)]">
      <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-3xl leading-[1.1] tracking-tight text-[var(--text)] sm:text-5xl">
              Have a good problem to solve?{" "}
              <span className="italic text-[var(--text-muted)]">
                I’d like to hear about it.
              </span>
            </h2>
            <p className="max-w-[52ch] text-base leading-relaxed text-[var(--text-muted)]">
              Open to product design leadership, founding product work, and
              focused design engagements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={openEmailCompose}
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
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
            <span>© 2026 {PROFILE.name}</span>
            <LiveClock />
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--text-muted)]">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[var(--text)]"
              >
                {s.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0 })}
              aria-label="Back to top"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--control-border)] bg-[var(--surface-raised)] px-3 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] active:translate-y-px"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
