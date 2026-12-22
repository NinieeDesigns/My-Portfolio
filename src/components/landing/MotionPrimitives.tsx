"use client";

import React, { useMemo, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from "framer-motion";
import { useThemeAndSound } from "@/components/ThemeAndSoundProvider";

/**
 * Multi-color scroll progress hairline along top edge.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #cb30e0 0%, #00c3d0 22%, #ffcc00 44%, #ff8d28 66%, #34c759 84%, #0088ff 100%)",
      }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] origin-left"
    />
  );
}

/**
 * athrix.me-inspired 5-layer progressive bottom viewport blur.
 */
export function GradualBottomBlur() {
  const layers = [
    {
      blur: "0.25rem",
      mask: "linear-gradient(to bottom, transparent 0%, black 25%, black 100%)",
    },
    {
      blur: "0.375rem",
      mask: "linear-gradient(to bottom, transparent 20%, black 45%, black 100%)",
    },
    {
      blur: "0.5rem",
      mask: "linear-gradient(to bottom, transparent 40%, black 65%, black 100%)",
    },
    {
      blur: "0.625rem",
      mask: "linear-gradient(to bottom, transparent 60%, black 85%, black 100%)",
    },
    {
      blur: "0.75rem",
      mask: "linear-gradient(to bottom, transparent 80%, black 100%)",
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-14"
    >
      {layers.map((layer, idx) => (
        <div
          key={idx}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${layer.blur})`,
            WebkitBackdropFilter: `blur(${layer.blur})`,
            maskImage: layer.mask,
            WebkitMaskImage: layer.mask,
          }}
        />
      ))}
    </div>
  );
}

/**
 * athrix.me-inspired BlurFade entrance animation.
 */
export function BlurFade({
  children,
  delay = 0,
  yOffset = 20,
  waitForLoader = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  waitForLoader?: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { loaderReady } = useThemeAndSound();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (waitForLoader) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset, filter: "blur(6px)" }}
        animate={
          loaderReady
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: yOffset, filter: "blur(6px)" }
        }
        transition={{
          duration: 0.62,
          delay: loaderReady ? delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -36px 0px" }}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface TextSegment {
  text: string;
  highlight?: boolean;
}

function RevealWord({
  word,
  highlight,
  baseOpacity,
  progress,
  start,
  end,
}: {
  word: string;
  highlight?: boolean;
  baseOpacity: number;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(
    progress,
    [start, end],
    [highlight ? Math.max(baseOpacity, 0.65) : baseOpacity, 1]
  );

  return (
    <motion.span
      style={{ opacity }}
      className={highlight ? "inline text-[#f9f9f9]" : "inline text-[#c1c1c1]"}
    >
      {word}
    </motion.span>
  );
}

/**
 * Scroll-scrubbed word-by-word opacity reveal.
 * Uses word tokens instead of per-character layers so mobile GPUs never drop mid-line glyphs.
 */
export function ScrollCharReveal({
  segments,
  className = "",
  baseOpacity = 0.28,
  offset = ["start 0.92", "center 0.5"],
}: {
  segments: TextSegment[];
  className?: string;
  baseOpacity?: number;
  offset?: UseScrollOptions["offset"];
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const { tokens, wordCount } = useMemo(() => {
    const out: { text: string; highlight?: boolean; isSpace: boolean; wordIdx: number }[] = [];
    let count = 0;
    for (const seg of segments) {
      const parts = seg.text.match(/(\s+|\S+)/g) ?? [];
      for (const part of parts) {
        const isSpace = /^\s+$/.test(part);
        out.push({
          text: part,
          highlight: seg.highlight,
          isSpace,
          wordIdx: isSpace ? -1 : count++,
        });
      }
    }
    return { tokens: out, wordCount: count };
  }, [segments]);

  const fullText = useMemo(
    () => segments.map((seg) => seg.text).join(""),
    [segments]
  );

  if (prefersReducedMotion) {
    return (
      <p className={className}>
        {segments.map((seg, i) => (
          <span
            key={i}
            className={seg.highlight ? "text-[#f9f9f9]" : "text-[#8e8e8e]"}
          >
            {seg.text}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {tokens.map((token, idx) => {
          if (token.isSpace) {
            return <React.Fragment key={idx}>{token.text}</React.Fragment>;
          }
          const start = (token.wordIdx / Math.max(wordCount, 1)) * 0.78;
          const end = Math.min(1, start + 0.22);
          return (
            <RevealWord
              key={idx}
              word={token.text}
              highlight={token.highlight}
              baseOpacity={baseOpacity}
              progress={scrollYProgress}
              start={start}
              end={end}
            />
          );
        })}
      </span>
    </p>
  );
}

/**
 * jeppesen.dev-inspired scroll-scrubbed clip-path portal reveal.
 */
export function ClipRevealPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.35"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(5% 4% 5% 4% round 22px)", "inset(0% 0% 0% 0% round 0px)"]
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ clipPath }} className={className}>
      {children}
    </motion.div>
  );
}
