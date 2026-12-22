"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVy: number;
  r: number;
  alpha: number;
  phase: number;
  swaySpeed: number;
  tint: string;
}

const PARTICLE_TINTS = [
  "244, 244, 244", // crisp snow white
  "244, 244, 244",
  "244, 244, 244",
  "244, 244, 244",
  "244, 244, 244",
  "0, 195, 208",   // subtle cyan accent (~15%)
  "101, 87, 255",  // subtle indigo accent
];

/**
 * Claude-home-inspired subtle ambient falling snow/starfield canvas.
 * Interactive on both desktop mouse hover and mobile touch drag.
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

    let vw = window.innerWidth || 1440;
    let vh = window.innerHeight || 900;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];

    const createParticle = (randomY: boolean): Particle => {
      const baseVy = 0.22 + Math.random() * 0.45;
      return {
        x: Math.random() * vw,
        y: randomY ? Math.random() * vh : -6,
        vx: 0,
        vy: baseVy,
        baseVy,
        r: 1 + Math.random() * 1.5,
        alpha: 0.14 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.012,
        tint: PARTICLE_TINTS[Math.floor(Math.random() * PARTICLE_TINTS.length)],
      };
    };

    const resize = () => {
      vw = window.innerWidth || 1440;
      vh = window.innerHeight || 900;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = vw < 640 ? 48 : 78;
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(true)
        );
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(true));
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    resize();

    const drawStatic = () => {
      ctx.clearRect(0, 0, vw, vh);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      const onReducedResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener("resize", onReducedResize);
      return () => {
        window.removeEventListener("resize", onReducedResize);
      };
    }

    const pointer = {
      active: false,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastX: 0,
      lastY: 0,
      hasLast: false,
    };

    const updatePointer = (x: number, y: number) => {
      if (pointer.hasLast) {
        pointer.vx = Math.max(-28, Math.min(28, x - pointer.lastX));
        pointer.vy = Math.max(-28, Math.min(28, y - pointer.lastY));
      }
      pointer.lastX = x;
      pointer.lastY = y;
      pointer.hasLast = true;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      pointer.hasLast = false;
      updatePointer(t.clientX, t.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      updatePointer(t.clientX, t.clientY);
    };

    const clearPointer = () => {
      pointer.active = false;
      pointer.hasLast = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    let rafId = 0;
    let paused = false;

    const onVisibilityChange = () => {
      paused = document.hidden;
    };

    const tick = () => {
      if (!paused) {
        ctx.clearRect(0, 0, vw, vh);
        const radius = vw < 640 ? 115 : 135;
        const radiusSq = radius * radius;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.swaySpeed;

          let drawAlpha = p.alpha;
          let drawRadius = p.r;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius);
              const nx = dx / dist;
              const ny = dy / dist;

              // Gently repel away from cursor/finger and swirl along drag velocity
              p.vx += nx * force * 0.48 + pointer.vx * force * 0.085;
              p.vy += ny * force * 0.48 + pointer.vy * force * 0.085;

              drawAlpha = Math.min(0.85, p.alpha + force * 0.42);
              drawRadius = p.r + force * 0.85;
            }
          }

          // Smooth damping back toward calm falling drift
          p.vx *= 0.94;
          p.vy = p.vy * 0.94 + p.baseVy * 0.06;

          p.x += p.vx + Math.sin(p.phase) * 0.24;
          p.y += p.vy;

          // Wrap edges cleanly
          if (p.y > vh + 8) {
            p.y = -6;
            p.x = Math.random() * vw;
            p.vx = 0;
            p.vy = p.baseVy;
          } else if (p.y < -12) {
            p.y = vh + 6;
          }
          if (p.x > vw + 8) p.x = -6;
          else if (p.x < -8) p.x = vw + 6;

          ctx.beginPath();
          ctx.arc(p.x, p.y, drawRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.tint}, ${drawAlpha})`;
          ctx.fill();
        }

        // Decay pointer drag momentum gently
        pointer.vx *= 0.86;
        pointer.vy *= 0.86;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", clearPointer);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", clearPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", clearPointer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
