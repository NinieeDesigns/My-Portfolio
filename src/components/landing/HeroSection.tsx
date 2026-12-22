"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Volume2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { toggleCleanPronunciation } from "@/lib/cleanAudio";
import { useThemeAndSound } from "@/components/ThemeAndSoundProvider";
import { BlurFade, ScrollCharReveal } from "./MotionPrimitives";

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="sm:h-[19px] sm:w-[19px]">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="sm:h-[19px] sm:w-[19px]">
      <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="sm:h-[18px] sm:w-[18px]">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="sm:h-[18px] sm:w-[18px]">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function HeroSection() {
  const [playing, setPlaying] = useState(false);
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

  const handlePlay = () => {
    toggleCleanPronunciation(PROFILE.audioSrc, setPlaying);
  };

  const pills = [
    {
      label: "Resume",
      href: PROFILE.resumeUrl,
      external: true,
      gradient: "linear-gradient(135deg, #cb30e0, #5e4eff)",
      icon: <FileText className="h-[15px] w-[15px] sm:h-[19px] sm:w-[19px]" aria-hidden="true" />,
    },
    {
      label: "Linkedin",
      href: "https://www.linkedin.com/in/aniebiet-peter-5ba80323a/",
      external: true,
      gradient: "linear-gradient(135deg, #00c3d0, #0088ff)",
      icon: <LinkedInIcon />,
    },
    {
      label: "Github",
      href: "https://github.com/NinieeDesigns",
      external: true,
      gradient: "linear-gradient(135deg, #34c759, #00c3d0)",
      icon: <GithubIcon />,
    },
    {
      label: "Twitter",
      href: "https://x.com/aniebietpeter_",
      external: true,
      gradient: "linear-gradient(135deg, #ffcc00, #ff8d28)",
      icon: <XIcon />,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/nii_bie/",
      external: true,
      gradient: "linear-gradient(135deg, #ff385c, #cb30e0)",
      icon: <InstagramIcon />,
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[796px] px-5 pb-10 pt-7 sm:px-0 sm:pb-20 sm:pt-16">
      {/* Top Bar: 3D Coin-Flip Avatar + Nav (stacked cleanly on mobile, split row on desktop) */}
      <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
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
        </div>

        <BlurFade waitForLoader delay={0.04} yOffset={12}>
          <nav
            aria-label="Primary navigation"
            className="font-alan flex items-center gap-6 text-[15px] font-medium text-[#b8b8b8] sm:font-akaya sm:gap-12 sm:text-[20px] sm:font-normal sm:text-[#dbdbdb]"
          >
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#00c3d0]"
            >
              Work
            </a>
            <a
              href="#experience"
              className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#ffcc00]"
            >
              Experience
            </a>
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
        </BlurFade>
      </header>

      {/* Dashed divider break below mobile nav */}
      <div
        aria-hidden="true"
        className="my-5 w-full border-t border-dashed border-[#4a4a4a] sm:hidden"
      />

      {/* Greeting + Pronunciation directly beside the sound button */}
      <BlurFade waitForLoader delay={0.1} yOffset={14} className="mt-1 sm:mt-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] leading-[1.35] sm:gap-x-2.5 sm:text-[24px]">
          <span className="whitespace-nowrap font-medium text-[#ffcc00]">
            I’m Aniebiet Peter,
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="whitespace-nowrap text-[14px] text-[#8e8e8e] sm:text-[24px]">
              ({PROFILE.pronunciation})
            </span>
            <button
              type="button"
              data-no-click-sound="true"
              onClick={handlePlay}
              aria-pressed={playing}
              aria-label={
                playing
                  ? "Stop name pronunciation"
                  : `Play pronunciation of ${PROFILE.name} (${PROFILE.pronunciation})`
              }
              title={playing ? "Stop pronunciation" : "Hear name pronunciation"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#dbdbdb] transition-transform duration-200 hover:scale-110 hover:text-[#00c3d0] active:scale-95 sm:h-10 sm:w-10"
            >
              {playing ? (
                <span className="flex h-3.5 items-end gap-[2px] sm:h-4 sm:gap-[2.5px]" aria-hidden="true">
                  <span className="animate-eq-1 h-full w-[2px] origin-bottom rounded-full bg-[#cb30e0] sm:w-[2.5px]" />
                  <span className="animate-eq-2 h-full w-[2px] origin-bottom rounded-full bg-[#00c3d0] sm:w-[2.5px]" />
                  <span className="animate-eq-3 h-full w-[2px] origin-bottom rounded-full bg-[#ffcc00] sm:w-[2.5px]" />
                  <span className="animate-eq-4 h-full w-[2px] origin-bottom rounded-full bg-[#ff8d28] sm:w-[2.5px]" />
                  <span className="animate-eq-5 h-full w-[2px] origin-bottom rounded-full bg-[#34c759] sm:w-[2.5px]" />
                </span>
              ) : (
                <Volume2 className="h-[18px] w-[18px] sm:h-6 sm:w-6" aria-hidden="true" />
              )}
            </button>
          </span>
        </div>
      </BlurFade>

      {/* Hero Narrative with Framer Per-Character Scroll Reveal */}
      <BlurFade waitForLoader delay={0.18} yOffset={16} className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
        <ScrollCharReveal
          baseOpacity={0.34}
          offset={["start 0.96", "center 0.25"]}
          className="text-[16px] leading-[1.6] tracking-[-0.01em] sm:text-[24px] sm:leading-[1.42]"
          segments={[
            { text: "I " },
            { text: "design digital experiences", highlight: true },
            {
              text: " from the way a product is structured to the smallest things people interact with. I like asking questions, figuring things out, and ",
            },
            { text: "getting into the details,", highlight: true },
            { text: " without losing sight of the bigger picture." },
          ]}
        />

        <ScrollCharReveal
          baseOpacity={0.34}
          offset={["start 0.96", "center 0.38"]}
          className="text-[16px] leading-[1.6] tracking-[-0.01em] sm:text-[24px] sm:leading-[1.42]"
          segments={[
            { text: "5 years of experience,", highlight: true },
            {
              text: " plenty still to learn, and always another detail to obsess over.",
            },
          ]}
        />
      </BlurFade>

      {/* Social & Resume Pill Row (wraps 3+2 neatly on 390px phone) */}
      <BlurFade waitForLoader delay={0.26} yOffset={16} className="mt-6 sm:mt-10">
        <div className="flex flex-wrap items-center gap-[10px] sm:gap-[16px]">
          {pills.map((pill) => (
            <a
              key={pill.label}
              href={pill.href}
              target={pill.external ? "_blank" : undefined}
              rel={pill.external ? "noopener noreferrer" : undefined}
              style={{
                background: `linear-gradient(#333333, #333333) padding-box, ${pill.gradient} border-box`,
                border: "1.5px solid transparent",
              }}
              className="inline-flex h-[36px] items-center gap-2 rounded-[14px] px-3.5 text-[13px] font-medium text-white transition-[transform,filter] duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] sm:h-[42px] sm:gap-[10px] sm:rounded-[18px] sm:px-[22px] sm:text-[18px]"
            >
              <span className="text-white">{pill.icon}</span>
              <span>{pill.label}</span>
            </a>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
