"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "@/components/ThemeAndSoundProvider";
import { BlurFade } from "./MotionPrimitives";

export function LandingFooter() {
  const { openEmailCompose } = useThemeAndSound();
  return (
    <footer className="mx-auto w-full max-w-[794px] px-5 pb-16 pt-12 sm:px-0 sm:pb-24 sm:pt-16">
      <BlurFade className="space-y-6 sm:space-y-7">
        <h2 className="font-akaya max-w-[640px] text-[28px] leading-[1.2] text-[#f4f4f4] sm:text-[48px] sm:leading-[1.15]">
          Have a good problem to solve? I’d like to hear about it.
        </h2>

        <div>
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={openEmailCompose}
            className="inline-flex h-[44px] w-[160px] items-center justify-center rounded-[15px] bg-[#f9f9f9] font-jakarta text-[15px] font-semibold text-[#333333] transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-white active:scale-[0.98] sm:h-[48px] sm:w-[174px] sm:text-[16px]"
          >
            Get in touch
          </a>
        </div>
      </BlurFade>

      <div className="mt-12 border-t border-[#3a3a3a] pt-6 text-left text-[14px] text-[#a1a1aa] sm:mt-14 sm:pt-8 sm:text-right sm:text-[16px]">
        © 2026 {PROFILE.name}
      </div>
    </footer>
  );
}
