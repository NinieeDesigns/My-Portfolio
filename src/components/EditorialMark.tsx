import React from "react";

/**
 * Editorial proofreader's underline paired with italic display type.
 * Used sparingly as the portfolio's single in-text highlight device.
 */
export function EditorialMark({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-display relative inline-block italic text-[var(--text)]">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 240 12"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 h-[0.26em] w-full text-[var(--accent)]"
      >
        <path
          d="M2 8.5C58 3.5 148 2.5 238 7.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
