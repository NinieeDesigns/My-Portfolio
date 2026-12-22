"use client";

import React from "react";
import { EXPERIENCE } from "@/data/portfolio";
import { BlurFade } from "./MotionPrimitives";

export function ExperienceSection() {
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
        {EXPERIENCE.map((item, idx) => (
          <BlurFade key={`${item.index}-${item.company}`} delay={idx * 0.04}>
            <div className="py-5 sm:border-b sm:border-[#2e2e2e] sm:py-0 sm:pb-6 sm:last:border-b-0">
              {/* Mobile hierarchy: Company first, then Role, Date */}
              <div className="flex items-start gap-3 sm:hidden">
                <span className="tabular-nums w-[28px] shrink-0 pt-0.5 text-[15px] font-medium leading-none text-[#666666]">
                  {item.index}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="text-[17px] font-medium leading-[1.3] text-[#f4f4f4]">
                    {item.company}
                  </div>
                  <div className="mt-0.5 text-[14px] leading-[1.45] text-[#9e9e9e]">
                    {item.role}, <span className="tabular-nums text-[#8e8e8e]">{item.period}</span>
                  </div>
                </div>
              </div>

              {/* Desktop hierarchy: Index + Role / Company + Period (static, no dropdown) */}
              <div className="hidden sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div className="flex min-w-0 flex-1 items-center gap-5">
                  <span className="tabular-nums w-[54px] shrink-0 text-[40px] font-semibold leading-none text-[#424242]">
                    {item.index}
                  </span>

                  <div className="min-w-0 space-y-1">
                    <div className="text-[32px] font-normal leading-[1.2] text-[#f4f4f4]">
                      {item.role}
                    </div>
                    <div className="text-[32px] font-medium leading-[1.2] text-[#757575]">
                      {item.company}
                    </div>
                  </div>
                </div>

                <span className="tabular-nums shrink-0 text-right text-[22px] text-[#dbdbdb]">
                  {item.period}
                </span>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
