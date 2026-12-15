"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { triggerTick } = useThemeAndSound();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {EXPERIENCE.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.number} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                triggerTick();
                setOpenIndex(isOpen ? null : idx);
              }}
              className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[var(--accent)]"
            >
              <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                <span className="font-mono-label text-xs text-[var(--text-muted)]">
                  {item.number}
                </span>
                <div className="min-w-0">
                  <span className="block text-sm font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:inline sm:text-[15px]">
                    {item.role}
                  </span>
                  <span className="hidden text-[var(--text-muted)] sm:mx-2 sm:inline">
                    ·
                  </span>
                  <span className="block text-sm text-[var(--text-secondary)] sm:inline">
                    {item.company}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono-label text-xs text-[var(--text-muted)]">
                  {item.period}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pl-8 pr-4 sm:pl-11">
                    <p className="mb-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                    <ul className="space-y-2">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{bullet}</span>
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
