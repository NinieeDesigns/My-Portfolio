"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "@/components/ThemeAndSoundProvider";
import { BlurFade } from "./MotionPrimitives";

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const [spinCount, setSpinCount] = useState(0);
  const lastSpinRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const { openEmailCompose } = useThemeAndSound();

  const triggerAvatarFlip = () => {
    if (prefersReducedMotion) return;
    const now = performance.now();
    if (now - lastSpinRef.current < 450) return;
    lastSpinRef.current = now;
    setSpinCount((c) => c + 1);
  };

  const handleAvatarHover = () => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    triggerAvatarFlip();
  };

  const handleAvatarClick = () => {
    triggerAvatarFlip();
  };

  const coinFaces = (
    <motion.div
      animate={prefersReducedMotion ? undefined : { rotateY: spinCount * 360 }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformStyle: "preserve-3d" }}
      className="relative h-full w-full"
    >
      {/* Front coin face: circular cyan-ringed portrait */}
      <div
        style={{ backfaceVisibility: "hidden" }}
        className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-[#00c3d0] bg-[#e5e5e5] sm:border-4"
      >
        <img
          src={PROFILE.avatarSrc}
          alt="Portrait of Aniebiet Peter"
          width={100}
          height={100}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Back coin face: studio monogram revealed mid-spin */}
      <div
        aria-hidden="true"
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 flex items-center justify-center rounded-full border-[3px] border-[#00c3d0] bg-[#232323] sm:border-4"
      >
        <span className="font-akaya text-[26px] leading-none text-[#ffcc00] sm:text-[42px]">
          A
        </span>
      </div>
    </motion.div>
  );

  const navLinks = (
    <nav
      aria-label="Primary navigation"
      className="font-alan flex items-center gap-6 text-[15px] font-medium text-[#b8b8b8] sm:font-akaya sm:gap-12 sm:text-[20px] sm:font-normal sm:text-[#dbdbdb]"
    >
      {isHome ? (
        <a
          href="#work"
          className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#00c3d0]"
        >
          Work
        </a>
      ) : (
        <Link
          href="/#work"
          aria-current="page"
          className="inline-flex min-h-[44px] items-center text-[#f4f4f4] transition-colors duration-200 hover:text-[#00c3d0]"
        >
          Work
        </Link>
      )}
      {isHome ? (
        <a
          href="#experience"
          className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#ffcc00]"
        >
          Experience
        </a>
      ) : (
        <Link
          href="/#experience"
          className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#ffcc00]"
        >
          Experience
        </Link>
      )}
      <a
        href={PROFILE.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#34c759] sm:hidden"
      >
        Resume
      </a>
      <a
        href={`mailto:${PROFILE.email}`}
        onClick={openEmailCompose}
        className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#cb30e0]"
      >
        Email
      </a>
    </nav>
  );

  return (
    <>
      <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        {isHome ? (
          <div
            data-hero-avatar="true"
            data-cursor="pointer"
            role="button"
            tabIndex={0}
            aria-label="Flip Aniebiet Peter portrait"
            onMouseEnter={handleAvatarHover}
            onClick={handleAvatarClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleAvatarClick();
              }
            }}
            style={{ perspective: 900 }}
            className="h-[60px] w-[60px] shrink-0 cursor-pointer select-none sm:h-[100px] sm:w-[100px]"
          >
            {coinFaces}
          </div>
        ) : (
          <Link
            href="/"
            data-cursor="pointer"
            aria-label="Back to Aniebiet Peter home"
            onMouseEnter={handleAvatarHover}
            style={{ perspective: 900 }}
            className="block h-[60px] w-[60px] shrink-0 cursor-pointer select-none sm:h-[100px] sm:w-[100px]"
          >
            {coinFaces}
          </Link>
        )}

        {isHome ? (
          <BlurFade waitForLoader delay={0.04} yOffset={12}>
            {navLinks}
          </BlurFade>
        ) : (
          navLinks
        )}
      </header>

      {/* Dashed divider break below mobile nav */}
      <div
        aria-hidden="true"
        className="my-5 w-full border-t border-dashed border-[#4a4a4a] sm:hidden"
      />
    </>
  );
}
