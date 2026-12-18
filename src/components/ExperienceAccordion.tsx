"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {EXPERIENCE.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={`${item.company}-${item.period}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group grid min-h-[56px] w-full grid-cols-1 items-center gap-1 py-4 text-left transition-colors duration-200 hover:text-[var(--accent)] sm:grid-cols-12 sm:gap-4"
            >
              <span className="text-base font-medium text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:col-span-5">
                {item.role}
              </span>
              <span className="text-sm text-[var(--text-muted)] sm:col-span-4 sm:text-base">
                {item.company}
              </span>
              <span className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                <span className="tabular-nums text-sm text-[var(--text-muted)]">
                  {item.period}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: -6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="max-w-[65ch] space-y-3 pb-6 pt-1">
                    <p className="text-base leading-relaxed text-[var(--text)]">
                      {item.summary}
                    </p>
                    <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="pl-4">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
