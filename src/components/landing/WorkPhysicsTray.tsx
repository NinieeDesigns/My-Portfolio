"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { useReducedMotion } from "framer-motion";
import { BlurFade } from "./MotionPrimitives";

interface SkillPillSpec {
  label: string;
  color: string;
  desktopCol: number;
  mobileCol: number;
  restAngle: number;
  mobileAngle: number;
}

const PILL_SPECS: SkillPillSpec[] = [
  { label: "Visual Design", color: "#cb30e0", desktopCol: 0.16, mobileCol: 0.22, restAngle: -0.09, mobileAngle: -0.24 },
  { label: "User Research", color: "#cb30e0", desktopCol: 0.37, mobileCol: 0.74, restAngle: 0.11, mobileAngle: 0.21 },
  { label: "Problem solving", color: "#ff385c", desktopCol: 0.17, mobileCol: 0.46, restAngle: -0.03, mobileAngle: -0.16 },
  { label: "Creative Direction", color: "#0088ff", desktopCol: 0.2, mobileCol: 0.2, restAngle: 0.04, mobileAngle: 0.26 },
  { label: "Product thinking", color: "#00c3d0", desktopCol: 0.42, mobileCol: 0.68, restAngle: -0.02, mobileAngle: -0.19 },
  { label: "UX strategy", color: "#00c3d0", desktopCol: 0.65, mobileCol: 0.35, restAngle: 0.05, mobileAngle: 0.17 },
  { label: "Interface Design", color: "#f4f4f4", desktopCol: 0.67, mobileCol: 0.78, restAngle: -0.04, mobileAngle: -0.25 },
  { label: "AI Exploration", color: "#ff8d28", desktopCol: 0.74, mobileCol: 0.5, restAngle: 0.06, mobileAngle: 0.22 },
  { label: "Prototyping", color: "#ff8d28", desktopCol: 0.61, mobileCol: 0.27, restAngle: -0.05, mobileAngle: -0.15 },
  { label: "Design Systems", color: "#0088ff", desktopCol: 0.83, mobileCol: 0.7, restAngle: 0.1, mobileAngle: 0.2 },
];

const FIXED_DT = 1000 / 120;
const MAX_FRAME_DELTA = 64;
const MAX_SUBSTEPS = 4;

export function WorkPhysicsTray() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [started, setStarted] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  // Track inner playfield width only (>16px threshold ignores mobile URL-bar height shifts)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = (w: number) => {
      const nextW = Math.round(w);
      if (nextW <= 0) return;
      setStageWidth((prev) => (Math.abs(nextW - prev) > 16 ? nextW : prev));
    };

    updateWidth(el.clientWidth);

    const resizeObs = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) updateWidth(rect.width);
    });

    resizeObs.observe(el);
    return () => resizeObs.disconnect();
  }, []);

  // One-shot trigger: drop pills strictly once per page load / refresh
  useEffect(() => {
    const el = stageRef.current;
    if (!el || started || prefersReducedMotion) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [started, prefersReducedMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !started || prefersReducedMotion) return;

    const stageW = stage.clientWidth || 718;
    const stageH = stage.clientHeight || 418;
    const isSmall = stageW < 520;

    const { Engine, World, Bodies, Body, Constraint, Events, Sleeping } = Matter;
    const engine = Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
      enableSleeping: true,
      positionIterations: 10,
      velocityIterations: 8,
      constraintIterations: 4,
    });

    const wallThick = 120;
    const floor = Bodies.rectangle(
      stageW / 2,
      stageH + wallThick / 2,
      stageW + wallThick * 2,
      wallThick,
      { isStatic: true, restitution: isSmall ? 0.2 : 0.14, friction: isSmall ? 0.5 : 0.75 }
    );
    const leftWall = Bodies.rectangle(
      -wallThick / 2,
      stageH / 2,
      wallThick,
      stageH * 4,
      { isStatic: true, restitution: 0.2, friction: 0.4 }
    );
    const rightWall = Bodies.rectangle(
      stageW + wallThick / 2,
      stageH / 2,
      wallThick,
      stageH * 4,
      { isStatic: true, restitution: 0.2, friction: 0.4 }
    );

    World.add(engine.world, [floor, leftWall, rightWall]);

    // Measure actual DOM pill dimensions so colliders match visuals 1:1 on desktop & mobile
    const pillSizes = PILL_SPECS.map((_, idx) => {
      const el = pillRefs.current[idx];
      return {
        w: el?.offsetWidth || (isSmall ? 108 : 168),
        h: el?.offsetHeight || (isSmall ? 34 : 52),
      };
    });

    const pillBodies = PILL_SPECS.map((spec, idx) => {
      const { w, h } = pillSizes[idx];
      const col = isSmall ? spec.mobileCol : spec.desktopCol;
      const targetX = stageW * col;
      const x = Math.max(w / 2 + 6, Math.min(stageW - w / 2 - 6, targetX));
      const y = isSmall
        ? -h * 0.55 - idx * (h + 14)
        : -h * 0.55 - Math.floor(idx / 3) * (h + 22) - (idx % 2) * 14;

      const body = Bodies.rectangle(x, y, w, h, {
        chamfer: { radius: Math.min(isSmall ? 12 : 18, Math.floor(h / 2) - 1) },
        restitution: isSmall ? 0.22 : 0.16,
        friction: isSmall ? 0.42 : 0.6,
        frictionStatic: isSmall ? 0.65 : 0.85,
        frictionAir: isSmall ? 0.018 : 0.022,
        angle: isSmall ? spec.mobileAngle : spec.restAngle * 0.75,
      });

      if (isSmall) {
        Body.setAngularVelocity(body, (idx % 2 === 0 ? 1 : -1) * 0.035);
        Body.setVelocity(body, { x: idx % 2 === 0 ? 0.6 : -0.6, y: 0 });
      }

      return body;
    });

    World.add(engine.world, pillBodies);

    let ceilingAdded = false;
    const maybeAddCeiling = () => {
      if (ceilingAdded) return;
      const allInside = pillBodies.every(
        (body, idx) => body.position.y > pillSizes[idx].h / 2 + 4
      );
      if (allInside) {
        ceilingAdded = true;
        const ceiling = Bodies.rectangle(
          stageW / 2,
          -wallThick / 2,
          stageW + wallThick * 2,
          wallThick,
          { isStatic: true, restitution: 0.14, friction: 0.4 }
        );
        World.add(engine.world, ceiling);
      }
    };

    const syncDom = () => {
      pillBodies.forEach((body, idx) => {
        const el = pillRefs.current[idx];
        if (!el) return;
        const { w, h } = pillSizes[idx];
        el.style.opacity = "1";
        el.style.transform = `translate3d(${body.position.x - w / 2}px, ${
          body.position.y - h / 2
        }px, 0) rotate(${body.angle}rad)`;
      });
      maybeAddCeiling();
    };

    Events.on(engine, "afterUpdate", syncDom);

    let dragConstraint: Matter.Constraint | null = null;
    let activeBody: Matter.Body | null = null;

    const getLocalPoint = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const pillEl = target?.closest("[data-pill-index]") as HTMLElement | null;
      if (!pillEl) return;

      const idx = Number(pillEl.dataset.pillIndex);
      const body = pillBodies[idx];
      if (!body) return;

      // Wake sleeping bodies so dragged pills interact naturally with neighbors
      pillBodies.forEach((b) => Sleeping.set(b, false));

      const pt = getLocalPoint(e);
      activeBody = body;
      dragConstraint = Constraint.create({
        pointA: {
          x: Math.max(16, Math.min(stageW - 16, pt.x)),
          y: Math.max(16, Math.min(stageH - 16, pt.y)),
        },
        bodyB: body,
        pointB: { x: pt.x - body.position.x, y: pt.y - body.position.y },
        stiffness: 0.18,
        damping: 0.18,
        length: 0,
      });
      World.add(engine.world, dragConstraint);
      pillEl.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragConstraint || !activeBody) return;
      const pt = getLocalPoint(e);
      dragConstraint.pointA.x = Math.max(16, Math.min(stageW - 16, pt.x));
      dragConstraint.pointA.y = Math.max(16, Math.min(stageH - 16, pt.y));
    };

    const releaseDrag = () => {
      if (dragConstraint) {
        World.remove(engine.world, dragConstraint);
        dragConstraint = null;
        activeBody = null;
      }
    };

    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", releaseDrag);
    window.addEventListener("pointercancel", releaseDrag);

    // Fixed-timestep accumulator for smooth motion across 60Hz / 120Hz displays
    let rafId = 0;
    let lastTime = performance.now();
    let accumulator = 0;

    // Paint initial clipped state immediately
    syncDom();

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, MAX_FRAME_DELTA);
      lastTime = now;
      accumulator += delta;

      let steps = 0;
      while (accumulator >= FIXED_DT && steps < MAX_SUBSTEPS) {
        Engine.update(engine, FIXED_DT);
        accumulator -= FIXED_DT;
        steps++;
      }

      // Guard against runaway backlog after tab switches
      if (steps === MAX_SUBSTEPS) {
        accumulator = 0;
      }

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", releaseDrag);
      window.removeEventListener("pointercancel", releaseDrag);
      Events.off(engine, "afterUpdate", syncDom);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [started, prefersReducedMotion, stageWidth]);

  return (
    <section className="mx-auto w-full max-w-[796px] px-5 py-10 sm:px-0 sm:py-16">
      <BlurFade className="mb-5 sm:mb-8">
        <h2 className="font-akaya text-[28px] leading-[1.18] text-[#f4f4f4] sm:text-[48px] sm:leading-[1.15]">
          A little of what goes into the work
        </h2>
      </BlurFade>

      <div className="relative h-[315px] w-full select-none sm:h-[475px]">
        {/* Crisp non-stretched SVG dashed blueprint frame overhanging all 4 corners */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[16px] h-[2px] w-full sm:top-[32px]"
        >
          <line x1="0" y1="1" x2="100%" y2="1" stroke="#757575" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[16px] h-[2px] w-full sm:bottom-[25px]"
        >
          <line x1="0" y1="1" x2="100%" y2="1" stroke="#757575" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[14px] h-full w-[2px] sm:left-[45px]"
        >
          <line x1="1" y1="0" x2="1" y2="100%" stroke="#757575" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[14px] h-full w-[2px] sm:right-[33px]"
        >
          <line x1="1" y1="0" x2="1" y2="100%" stroke="#757575" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>

        {/* Corner intersection dots centered on line crossings */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[15px] top-[17px] h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#757575] sm:left-[46px] sm:top-[33px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[15px] top-[17px] h-[6px] w-[6px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#757575] sm:right-[34px] sm:top-[33px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[17px] left-[15px] h-[6px] w-[6px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#757575] sm:bottom-[26px] sm:left-[46px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[17px] right-[15px] h-[6px] w-[6px] translate-x-1/2 translate-y-1/2 rounded-full bg-[#757575] sm:bottom-[26px] sm:right-[34px]"
        />

        {/* Inner clipped playfield: pills emerge strictly from the top dashed line */}
        <div
          ref={stageRef}
          className={`absolute inset-x-[14px] bottom-[16px] top-[16px] touch-pan-y overflow-hidden sm:bottom-[25px] sm:left-[45px] sm:right-[33px] sm:top-[32px] ${
            prefersReducedMotion ? "flex flex-wrap items-end justify-center gap-2 p-3" : ""
          }`}
        >
          {PILL_SPECS.map((spec, idx) => (
            <div
              key={`${spec.label}-${idx}`}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              data-pill-index={idx}
              data-cursor="pointer"
              style={
                prefersReducedMotion
                  ? { color: spec.color }
                  : {
                      color: spec.color,
                      opacity: 0,
                      transform: "translate3d(0, -120px, 0)",
                      willChange: "transform",
                    }
              }
              className={`physics-pill inline-flex h-[34px] touch-none items-center justify-center whitespace-nowrap rounded-[12px] border border-[#4a4a4a] bg-[#333333] px-3 text-[12px] font-medium transition-colors duration-150 hover:border-[#757575] hover:bg-[#3a3a3a] active:cursor-grabbing sm:h-[52px] sm:rounded-[18px] sm:px-6 sm:text-[16px] ${
                prefersReducedMotion ? "relative" : "absolute left-0 top-0"
              }`}
            >
              {spec.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
