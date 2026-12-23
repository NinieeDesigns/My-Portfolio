"use client";

import React, { useEffect, useRef } from "react";

/**
 * Easy-to-customize colors for the Dot Studio-style micro-dot energy background.
 * Base matches the portfolio's #232323 dark canvas; hover wake blends Aniebiet's signature hues.
 */
export const DOT_GRID_COLORS = {
  baseBg: "#232323",
  lowEnergyRgb: "244, 244, 244",
  accentPalette: [
    [0, 195, 208],   // cyan (#00c3d0)
    [101, 87, 255],  // electric indigo (#6557ff)
    [203, 48, 224],  // violet (#cb30e0)
    [255, 204, 0],   // yellow (#ffcc00)
  ] as const,
} as const;

const CELL_SIZE = 13; // exact 2x the 6.5px CSS resting dot grid
const CELL_OFFSET = 3.25; // centers every canvas cell on a resting CSS dot
const DECAY_TAU_MS = 260; // full fade-out ~600-700ms when cursor stops

function sampleAccentColor(x: number, y: number, timeSec: number): [number, number, number] {
  const palette = DOT_GRID_COLORS.accentPalette;
  const count = palette.length;
  // Broad spatial wave (~440px) so wakes feel cohesive instead of noisy confetti
  const wave =
    Math.sin(x / 210 + y / 340 + timeSec * 0.25) * 0.5 + 0.5;
  const drift = ((x * 0.0009 + y * 0.0005 + timeSec * 0.04) % 1 + 1) % 1;
  const pos = ((wave * 0.55 + drift * 0.45) * count) % count;
  const i0 = Math.floor(pos);
  const i1 = (i0 + 1) % count;
  const frac = pos - i0;
  const c0 = palette[i0];
  const c1 = palette[i1];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * frac),
    Math.round(c0[1] + (c1[1] - c0[1]) * frac),
    Math.round(c0[2] + (c1[2] - c0[2]) * frac),
  ];
}

/**
 * Hybrid 3-layer interactive micro-dot matrix inspired by dot-studio-template.framer.website:
 * 1. Base #232323 studio ground with subtle radial ambient depth
 * 2. Pure CSS 6.5px × 6.5px resting micro-dot grid
 * 3. Concentric 13px × 13px 2D canvas energy wake (dots → filled accents → hollow rings)
 *    responding to both desktop mouse hover and mobile touch drag, sleeping at 0% CPU when idle.
 */
export function AmbientParticleBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    let vw = window.innerWidth || 1440;
    let vh = window.innerHeight || 900;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 0;
    let rows = 0;
    let energy = new Float32Array(0);

    let rafId = 0;
    let isRunning = false;
    let lastFrameTime = performance.now();

    const prevPointer = { x: 0, y: 0, has: false };

    const resize = () => {
      vw = window.innerWidth || 1440;
      vh = window.innerHeight || 900;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(vw / CELL_SIZE) + 1;
      rows = Math.ceil(vh / CELL_SIZE) + 1;
      energy = new Float32Array(cols * rows);
    };

    resize();

    const renderFrame = (now: number) => {
      const dt = Math.min(64, Math.max(4, now - lastFrameTime));
      lastFrameTime = now;
      const decayFactor = Math.exp(-dt / DECAY_TAU_MS);
      const timeSec = now * 0.001;

      ctx.clearRect(0, 0, vw, vh);

      let anyActive = false;

      for (let r = 0; r < rows; r++) {
        const cy = CELL_OFFSET + r * CELL_SIZE;
        const rowOffset = r * cols;

        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          const e = energy[idx];
          if (e < 0.008) {
            if (e !== 0) energy[idx] = 0;
            continue;
          }

          anyActive = true;
          const cx = CELL_OFFSET + c * CELL_SIZE;

          if (e >= 0.68) {
            // Tier 3 (High energy): hollow stroked ring in portfolio accent
            const t = Math.min(1, (e - 0.68) / 0.32);
            const [cr, cg, cb] = sampleAccentColor(cx, cy, timeSec);
            const radius = 3.3 + t * 1.0;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(0.72 + t * 0.26).toFixed(3)})`;
            ctx.lineWidth = 1.45;
            ctx.stroke();
          } else if (e >= 0.34) {
            // Tier 2 (Medium energy): filled portfolio-accent dot
            const t = (e - 0.34) / 0.34;
            const [cr, cg, cb] = sampleAccentColor(cx, cy, timeSec);
            const radius = 1.8 + t * 0.85;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${(0.52 + t * 0.42).toFixed(3)})`;
            ctx.fill();
          } else if (e > 0.04) {
            // Tier 1 (Low energy / fading tail): soft cool-white micro dot
            const t = (e - 0.04) / 0.3;
            const radius = 1.0 + t * 0.7;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${DOT_GRID_COLORS.lowEnergyRgb}, ${(0.18 + t * 0.5).toFixed(3)})`;
            ctx.fill();
          }

          energy[idx] = e * decayFactor;
        }
      }

      if (anyActive) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        isRunning = false;
        ctx.clearRect(0, 0, vw, vh);
      }
    };

    const wakeLoop = () => {
      if (isRunning || document.hidden) return;
      isRunning = true;
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const injectStamp = (x: number, y: number, radius: number, strength: number) => {
      const minC = Math.max(0, Math.floor((x - radius - CELL_OFFSET) / CELL_SIZE));
      const maxC = Math.min(cols - 1, Math.ceil((x + radius - CELL_OFFSET) / CELL_SIZE));
      const minR = Math.max(0, Math.floor((y - radius - CELL_OFFSET) / CELL_SIZE));
      const maxR = Math.min(rows - 1, Math.ceil((y + radius - CELL_OFFSET) / CELL_SIZE));
      const radiusSq = radius * radius;

      for (let r = minR; r <= maxR; r++) {
        const cy = CELL_OFFSET + r * CELL_SIZE;
        const dy = cy - y;
        const dySq = dy * dy;
        const rowOffset = r * cols;

        for (let c = minC; c <= maxC; c++) {
          const cx = CELL_OFFSET + c * CELL_SIZE;
          const dx = cx - x;
          const distSq = dx * dx + dySq;
          if (distSq >= radiusSq) continue;

          const falloff = 1 - Math.sqrt(distSq) / radius;
          const idx = rowOffset + c;
          const next = energy[idx] + falloff * strength;
          energy[idx] = next > 1 ? 1 : next;
        }
      }
    };

    const handleMove = (x: number, y: number, isTouch: boolean) => {
      if (document.hidden) return;
      const radius = isTouch ? 54 : 62;

      if (!prevPointer.has) {
        prevPointer.x = x;
        prevPointer.y = y;
        prevPointer.has = true;
        injectStamp(x, y, radius, isTouch ? 0.34 : 0.24);
        wakeLoop();
        return;
      }

      const dx = x - prevPointer.x;
      const dy = y - prevPointer.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 1.5) return;

      // Brisk swipes/drags push core cells into high-energy hollow rings
      const speedBoost = Math.min(1, dist / 26);
      const strength = (isTouch ? 0.22 : 0.16) + speedBoost * (isTouch ? 0.26 : 0.22);

      const step = 8;
      const steps = Math.max(1, Math.min(18, Math.ceil(dist / step)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        injectStamp(
          prevPointer.x + dx * t,
          prevPointer.y + dy * t,
          radius,
          strength / Math.max(1, steps * 0.45)
        );
      }

      prevPointer.x = x;
      prevPointer.y = y;
      wakeLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // handled by touch listeners for smooth drag
      handleMove(e.clientX, e.clientY, false);
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      prevPointer.has = false;
      handleMove(t.clientX, t.clientY, true);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      handleMove(t.clientX, t.clientY, true);
    };

    const clearPrev = () => {
      prevPointer.has = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden && isRunning) {
        window.cancelAnimationFrame(rafId);
        isRunning = false;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", clearPrev);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", clearPrev, { passive: true });
    window.addEventListener("touchcancel", clearPrev, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", clearPrev);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", clearPrev);
      window.removeEventListener("touchcancel", clearPrev);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: DOT_GRID_COLORS.baseBg,
        backgroundImage:
          "radial-gradient(58% 50% at 22% 30%, rgba(255, 255, 255, 0.035), transparent 75%), radial-gradient(50% 44% at 76% 22%, rgba(0, 195, 208, 0.025), transparent 75%)",
      }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Resting 6.5px × 6.5px micro-dot matrix matching dot-studio-template.framer.website */}
      <div
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.16) 0 13%, transparent 17%)",
          backgroundSize: "6.5px 6.5px",
          opacity: 0.6,
        }}
        className="absolute inset-0"
      />

      {/* Interactive 13px × 13px energy-field canvas (hover on desktop + touch drag on mobile) */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
