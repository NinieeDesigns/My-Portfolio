"use client";

import React, { useState } from "react";
import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LiveClock } from "./LiveClock";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const { triggerTick } = useThemeAndSound();

  const handleCopy = () => {
    triggerTick();
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-[780px] border-x border-[var(--rail)] px-5 py-16 sm:px-8 sm:py-20">
        <div className="space-y-6">
          <p className="font-mono-label text-xs uppercase tracking-widest text-[var(--accent)]">
            Let&apos;s work together
          </p>
          <h2 className="font-serif-display max-w-lg text-3xl leading-tight tracking-tight text-[var(--text)] sm:text-5xl">
            Have a good problem to solve?{" "}
            <span className="italic text-[var(--text-secondary)]">
              I&apos;d like to hear about it.
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={triggerTick}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" />
              <span>Get in touch</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent)]" />
                  <span className="text-[var(--text)]">Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-muted)]">
            <span>© 2026 {PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <LiveClock />
          </div>

          <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
            {PROFILE.socials
              .filter((s) => s.external)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={triggerTick}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {s.label}
                </a>
              ))}
            <button
              type="button"
              onClick={() => {
                triggerTick();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 font-mono-label text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
