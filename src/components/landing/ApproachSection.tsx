"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BlurFade, ClipRevealPanel, ScrollCharReveal } from "./MotionPrimitives";
import { FRAMER_VECTOR_19_PATH } from "./NotchedDivider";

export function ApproachSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative my-6 w-full overflow-hidden sm:my-12">
      <ClipRevealPanel>
        <div className="relative w-full">
          {/* Exact Vector 19 notched crown transitioning smoothly into #3a3a3a */}
          <div className="-mx-8 -mb-2 overflow-hidden sm:-mb-6">
            <svg
              viewBox="0 0 1526 95"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="block h-[38px] w-[calc(100%+64px)] sm:h-[95px]"
            >
              <path d={FRAMER_VECTOR_19_PATH} fill="#3a3a3a" />
            </svg>
          </div>

          <div className="bg-[#3a3a3a] px-5 pb-16 pt-8 sm:px-0 sm:pb-24 sm:pt-14">
            <div className="mx-auto max-w-[796px]">
              <BlurFade className="flex items-center justify-between gap-4">
                <h2 className="font-akaya text-[28px] leading-[1.18] text-[#f4f4f4] sm:text-[48px] sm:leading-[1.15]">
                  How I approach design
                </h2>

                <motion.svg
                  whileHover={
                    prefersReducedMotion ? undefined : { rotate: 12, scale: 1.1 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                  width="48"
                  height="37"
                  viewBox="0 0 48 37"
                  fill="none"
                  aria-hidden="true"
                  className="h-[28px] w-[36px] shrink-0 sm:h-[37px] sm:w-[48px]"
                >
                  <path
                    d="M17 5V14"
                    stroke="#ffcc00"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M31 4V13"
                    stroke="#ffcc00"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 19C13.5 32 34.5 32 42 18"
                    stroke="#ffcc00"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </BlurFade>

              <div className="mt-6 space-y-5 sm:mt-8 sm:space-y-7">
                <ScrollCharReveal
                  baseOpacity={0.2}
                  offset={["start 0.92", "center 0.5"]}
                  className="text-[16px] leading-[1.6] sm:text-[24px] sm:leading-[1.42]"
                  segments={[
                    {
                      text: "I like to understand the problem before deciding what the solution should look like.",
                      highlight: true,
                    },
                  ]}
                />

                <ScrollCharReveal
                  baseOpacity={0.14}
                  offset={["start 0.92", "center 0.5"]}
                  className="text-[16px] leading-[1.6] sm:text-[24px] sm:leading-[1.42]"
                  segments={[
                    {
                      text: "That means asking questions, looking at how people actually use a product, exploring different directions, and working through the details. Sometimes the answer is a new feature. Sometimes it’s making an existing one less confusing. Either way, the decisions should have a reason behind them.",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </ClipRevealPanel>
    </section>
  );
}
