"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { BlurFade } from "./MotionPrimitives";

const ROW_ACCENTS = [
  "#cb30e0",
  "#00c3d0",
  "#ff8d28",
  "#34c759",
  "#0088ff",
  "#ff385c",
];

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[794px] scroll-mt-12 px-5 py-12 sm:px-0 sm:py-24"
    >
      <BlurFade>
        <h2 className="font-akaya text-[30px] leading-[1.15] text-[#f4f4f4] sm:text-[48px]">
          Experience
        </h2>
      </BlurFade>

      <div className="mt-8 divide-y divide-[#323232] sm:mt-14 sm:divide-y-0 sm:space-y-8">
        {EXPERIENCE.map((item, idx) => {
          const isOpen = openIndex === idx;
          const accent = ROW_ACCENTS[idx % ROW_ACCENTS.length];
          return (
            <BlurFade key={`${item.index}-${item.company}`} delay={idx * 0.04}>
              <div className="py-5 sm:border-b sm:border-[#2e2e2e] sm:py-0 sm:pb-6 sm:last:border-b-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group flex w-full items-start justify-between gap-3 text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:items-center sm:gap-6 sm:hover:translate-x-1.5"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-5">
                    <span
                      style={{ color: isOpen ? accent : undefined }}
                      className="tabular-nums w-[30px] shrink-0 pt-0.5 text-[18px] font-semibold leading-none text-[#555555] transition-colors duration-200 group-hover:text-[#8e8e8e] sm:w-[54px] sm:pt-0 sm:text-[40px] sm:text-[#424242]"
                    >
                      {item.index}
                    </span>

                    <div className="min-w-0 space-y-0.5 sm:space-y-1">
                      <div className="text-[17px] font-medium leading-[1.25] text-[#f4f4f4] transition-colors duration-200 sm:text-[32px] sm:font-normal sm:leading-[1.2]">
                        {item.role}
                      </div>
                      <div className="text-[14px] font-medium leading-[1.3] text-[#8e8e8e] sm:text-[32px] sm:leading-[1.2] sm:text-[#757575]">
                        {item.company}
                      </div>
                      <div className="tabular-nums pt-0.5 text-[12px] text-[#a1a1aa] sm:hidden">
                        {item.period}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 pt-1 sm:pt-0">
                    <span className="tabular-nums hidden text-right text-[22px] text-[#dbdbdb] sm:inline">
                      {item.period}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      style={{ color: isOpen ? accent : undefined }}
                      className={`h-4 w-4 text-[#757575] transition-transform duration-200 sm:h-5 sm:w-5 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-3 pl-[42px] pr-2 sm:pl-[74px]">
                        <p className="text-[14px] leading-relaxed text-[#c1c1c1] sm:text-[16px]">
                          {item.summary}
                        </p>
                        <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[#9a9a9a] sm:text-[15px]">
                          {item.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: accent }}
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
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
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
