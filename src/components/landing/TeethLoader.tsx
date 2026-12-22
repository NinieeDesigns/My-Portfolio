"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FRAMER_VECTOR_19_PATH } from "./NotchedDivider";

/**
 * Easy-to-swap color palette for the interlocking gear-teeth preloader.
 * Drawn directly from the portfolio's indigo, cyan, and greeting yellow accents.
 */
export const LOADER_COLORS = {
  curtainBg: "#1b1b1b",
  topTeethAccent: "#6557ff",
  bottomTeethAccent: "#00c3d0",
  counterAccent: "#ffcc00",
} as const;

type LoaderPhase = "loading" | "unmesh" | "open" | "done";

export function TeethLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<LoaderPhase>("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let rafId = 0;
    const start = performance.now();
    const fillDuration = 650;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / fillDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const unmeshTimer = window.setTimeout(() => setPhase("unmesh"), 650);
    const openTimer = window.setTimeout(() => setPhase("open"), 890);
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = prevOverflow;
    }, 1620);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(unmeshTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  if (phase === "done") return null;

  const isUnmeshed = phase === "unmesh";
  const isOpen = phase === "open";

  return (
    <div
      role="status"
      aria-label={`Loading portfolio ${progress}%`}
      className={`fixed inset-0 z-[200] overflow-hidden ${
        isOpen ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Top interlocking gear jaw (indigo accent) */}
      <motion.div
        initial={{ x: 0, y: "0%" }}
        animate={
          isOpen
            ? { x: 44, y: "-115%" }
            : isUnmeshed
              ? { x: 20, y: "-2%" }
              : { x: 0, y: "0%" }
        }
        transition={
          isOpen
            ? { duration: 0.68, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ backgroundColor: LOADER_COLORS.curtainBg }}
        className="absolute inset-x-0 top-0 h-[50vh] will-change-transform"
      >
        {/* Downward-facing interlocking gear teeth along bottom edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1526 95"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none -mx-12 -mb-[38px] block h-[54px] w-[calc(100%+96px)] -scale-y-100 sm:-mb-[60px] sm:h-[84px]"
          style={{ position: "absolute", bottom: 0, left: 0 }}
        >
          <path d={FRAMER_VECTOR_19_PATH} fill={LOADER_COLORS.topTeethAccent} />
          <path
            d={FRAMER_VECTOR_19_PATH}
            fill={LOADER_COLORS.curtainBg}
            transform="translate(0, 16)"
          />
        </svg>
      </motion.div>

      {/* Bottom interlocking gear jaw (cyan accent) */}
      <motion.div
        initial={{ x: 0, y: "0%" }}
        animate={
          isOpen
            ? { x: -44, y: "115%" }
            : isUnmeshed
              ? { x: -20, y: "2%" }
              : { x: 0, y: "0%" }
        }
        transition={
          isOpen
            ? { duration: 0.68, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ backgroundColor: LOADER_COLORS.curtainBg }}
        className="absolute inset-x-0 bottom-0 h-[50vh] will-change-transform"
      >
        {/* Upward-facing interlocking gear teeth flipped horizontally to mesh cleanly */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1526 95"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none -mx-12 -mt-[38px] block h-[54px] w-[calc(100%+96px)] -scale-x-100 sm:-mt-[60px] sm:h-[84px]"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <path d={FRAMER_VECTOR_19_PATH} fill={LOADER_COLORS.bottomTeethAccent} />
          <path
            d={FRAMER_VECTOR_19_PATH}
            fill={LOADER_COLORS.curtainBg}
            transform="translate(0, 16)"
          />
        </svg>
      </motion.div>

      {/* Center name & percentage lockup */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={
          isUnmeshed || isOpen
            ? { opacity: 0, scale: 0.94 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center px-6"
      >
        <div className="flex flex-col items-center gap-3 rounded-[18px] border border-[#2f2f2f] bg-[#1b1b1b]/95 px-6 py-4 text-center shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-sm">
          <span className="font-akaya text-[26px] leading-none text-[#f4f4f4] sm:text-[36px]">
            Aniebiet Peter
          </span>
          <span
            style={{ color: LOADER_COLORS.counterAccent }}
            className="tabular-nums text-[14px] font-medium tracking-wide"
          >
            {String(progress).padStart(2, "0")}%
          </span>
          <div className="h-[2px] w-28 overflow-hidden rounded-full bg-[#333333]">
            <div
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, #cb30e0 0%, #6557ff 28%, #00c3d0 62%, #ffcc00 100%)",
              }}
              className="h-full transition-[width] duration-75 ease-out"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
