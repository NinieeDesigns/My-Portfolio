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
}

const PILL_SPECS: SkillPillSpec[] = [
  { label: "Visual Design", color: "#cb30e0", desktopCol: 0.17, mobileCol: 0.27, restAngle: -0.1 },
  { label: "User Research", color: "#cb30e0", desktopCol: 0.39, mobileCol: 0.72, restAngle: 0.12 },
  { label: "Problem solving", color: "#ff385c", desktopCol: 0.18, mobileCol: 0.28, restAngle: 0 },
  { label: "Creative Direction", color: "#0088ff", desktopCol: 0.19, mobileCol: 0.72, restAngle: 0 },
  { label: "Product thinking", color: "#00c3d0", desktopCol: 0.42, mobileCol: 0.29, restAngle: 0 },
  { label: "UX strategy", color: "#00c3d0", desktopCol: 0.65, mobileCol: 0.72, restAngle: 0 },
  { label: "Interface Design", color: "#f4f4f4", desktopCol: 0.66, mobileCol: 0.28, restAngle: 0 },
  { label: "AI Exploration", color: "#ff8d28", desktopCol: 0.72, mobileCol: 0.72, restAngle: 0 },
  { label: "Prototyping", color: "#ff8d28", desktopCol: 0.62, mobileCol: 0.27, restAngle: 0 },
  { label: "Design Systems", color: "#0088ff", desktopCol: 0.82, mobileCol: 0.72, restAngle: 0.14 },
];

export function WorkPhysicsTray() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dropFnRef = useRef<(() => void) | null>(null);
  const wasVisibleRef = useRef(false);
  const [initialized, setInitialized] = useState(false);
  const [dims, setDims] = useState({ width: 0, height: 0 });
  const prefersReducedMotion = useReducedMotion();

  // Track container dimensions so Matter.js walls, floor, and colliders adapt cleanly on resize/mobile
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateDims = (w: number, h: number) => {
      const nextW = Math.round(w);
      const nextH = Math.round(h);
      if (nextW <= 0 || nextH <= 0) return;
      setDims((prev) => {
        if (Math.abs(nextW - prev.width) > 12 || Math.abs(nextH - prev.height) > 12) {
          return { width: nextW, height: nextH };
        }
        return prev;
      });
    };

    updateDims(el.clientWidth, el.clientHeight);

    const resizeObs = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        updateDims(rect.width, rect.height);
      }
    });

    resizeObs.observe(el);
    return () => resizeObs.disconnect();
  }, []);

  // Always drop from the top whenever scrolling into the skillset section
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisibleRef.current) {
          wasVisibleRef.current = true;
          if (!initialized) {
            setInitialized(true);
          } else {
            dropFnRef.current?.();
          }
        } else if (!entry.isIntersecting && wasVisibleRef.current) {
          wasVisibleRef.current = false;
        }
      },
      { threshold: 0.18 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [initialized, prefersReducedMotion, dims.width, dims.height]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !initialized || prefersReducedMotion) return;

    const width = dims.width || container.clientWidth || 794;
    const height = dims.height || container.clientHeight || 475;
    const isSmall = width < 560;
    const padX = isSmall ? 14 : 48;
    const floorY = height - (isSmall ? 18 : 26);

    const { Engine, World, Bodies, Body, Constraint, Events } = Matter;
    const engine = Engine.create({
      gravity: { x: 0, y: 0.9, scale: 0.001 },
    });

    const wallThick = 120;
    const floor = Bodies.rectangle(
      width / 2,
      floorY + wallThick / 2,
      width + 200,
      wallThick,
      { isStatic: true, restitution: 0.35, friction: 0.65 }
    );
    const leftWall = Bodies.rectangle(
      padX - wallThick / 2,
      height / 2,
      wallThick,
      height * 4,
      { isStatic: true, restitution: 0.3 }
    );
    const rightWall = Bodies.rectangle(
      width - padX + wallThick / 2,
      height / 2,
      wallThick,
      height * 4,
      { isStatic: true, restitution: 0.3 }
    );

    World.add(engine.world, [floor, leftWall, rightWall]);

    // Measure actual DOM pill dimensions so colliders match visuals 1:1 on mobile & desktop
    const pillSizes = PILL_SPECS.map((_, idx) => {
      const el = pillRefs.current[idx];
      return {
        w: el?.offsetWidth || (isSmall ? 120 : 168),
        h: el?.offsetHeight || (isSmall ? 34 : 52),
      };
    });

    const getSpawnPos = (idx: number) => {
      const spec = PILL_SPECS[idx];
      const { w, h } = pillSizes[idx];
      const targetX = width * (isSmall ? spec.mobileCol : spec.desktopCol);
      const x = Math.max(
        padX + w / 2 + 4,
        Math.min(width - padX - w / 2 - 4, targetX)
      );
      const row = isSmall ? Math.floor(idx / 2) : Math.floor(idx / 3);
      const y = -h - row * (h + 18) - (idx % 2) * 14;
      return { x, y };
    };

    const pillBodies = PILL_SPECS.map((spec, idx) => {
      const { w, h } = pillSizes[idx];
      const { x, y } = getSpawnPos(idx);
      return Bodies.rectangle(x, y, w, h, {
        chamfer: { radius: Math.min(14, h / 2) },
        restitution: 0.38,
        friction: 0.5,
        frictionAir: 0.018,
        angle: spec.restAngle * (isSmall ? 0.5 : 1),
      });
    });

    World.add(engine.world, pillBodies);

    dropFnRef.current = () => {
      pillBodies.forEach((body, idx) => {
        const spec = PILL_SPECS[idx];
        const { x, y } = getSpawnPos(idx);
        Body.setPosition(body, { x, y });
        Body.setVelocity(body, { x: 0, y: 0.4 });
        Body.setAngularVelocity(body, 0);
        Body.setAngle(body, spec.restAngle * (isSmall ? 0.5 : 1));
      });
    };

    let dragConstraint: Matter.Constraint | null = null;
    let activeBody: Matter.Body | null = null;

    const getLocalPoint = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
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

      const pt = getLocalPoint(e);
      activeBody = body;
      dragConstraint = Constraint.create({
        pointA: pt,
        bodyB: body,
        pointB: { x: pt.x - body.position.x, y: pt.y - body.position.y },
        stiffness: 0.22,
        damping: 0.16,
        length: 0,
      });
      World.add(engine.world, dragConstraint);
      pillEl.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragConstraint || !activeBody) return;
      const pt = getLocalPoint(e);
      dragConstraint.pointA.x = Math.max(padX + 16, Math.min(width - padX - 16, pt.x));
      dragConstraint.pointA.y = Math.max(20, Math.min(floorY - 16, pt.y));
    };

    const releaseDrag = () => {
      if (dragConstraint) {
        World.remove(engine.world, dragConstraint);
        dragConstraint = null;
        activeBody = null;
      }
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", releaseDrag);
    window.addEventListener("pointercancel", releaseDrag);

    let rafId = 0;
    let lastTime = performance.now();

    const syncDom = () => {
      pillBodies.forEach((body, idx) => {
        const el = pillRefs.current[idx];
        if (!el) return;
        const { w, h } = pillSizes[idx];
        // Keep both horizontal position and floor cleanly inside container bounds
        const clampedX = Math.max(
          padX + w / 2,
          Math.min(width - padX - w / 2, body.position.x)
        );
        const clampedY = Math.min(floorY - h / 2, body.position.y);
        if (clampedX !== body.position.x || clampedY !== body.position.y) {
          Body.setPosition(body, { x: clampedX, y: clampedY });
          if (clampedY !== body.position.y && body.velocity.y > 0) {
            Body.setVelocity(body, { x: body.velocity.x, y: 0 });
          }
        }
        el.style.transform = `translate3d(${body.position.x - w / 2}px, ${
          body.position.y - h / 2
        }px, 0) rotate(${body.angle}rad)`;
      });
    };

    Events.on(engine, "afterUpdate", syncDom);

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 32);
      lastTime = now;
      Engine.update(engine, dt);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", releaseDrag);
      window.removeEventListener("pointercancel", releaseDrag);
      Events.off(engine, "afterUpdate", syncDom);
      World.clear(engine.world, false);
      Engine.clear(engine);
      dropFnRef.current = null;
    };
  }, [initialized, prefersReducedMotion, dims.width, dims.height]);

  return (
    <section className="mx-auto w-full max-w-[796px] px-5 py-12 sm:px-0 sm:py-16">
      <BlurFade className="mb-5 sm:mb-8">
        <h2 className="font-akaya text-[28px] leading-[1.18] text-[#f4f4f4] sm:text-[48px] sm:leading-[1.15]">
          A little of what goes into the work
        </h2>
      </BlurFade>

      <BlurFade delay={0.08}>
        <div
          ref={containerRef}
          className="relative h-[360px] w-full select-none overflow-hidden sm:h-[475px]"
        >
          {/* Dashed Blueprint Frame with corner dots matching Figma Group 6 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 794 475"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <line
              x1="0"
              y1="32"
              x2="794"
              y2="32"
              stroke="#757575"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <line
              x1="0"
              y1="450"
              x2="794"
              y2="450"
              stroke="#757575"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <line
              x1="45"
              y1="0"
              x2="45"
              y2="475"
              stroke="#757575"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <line
              x1="761"
              y1="0"
              x2="761"
              y2="475"
              stroke="#757575"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="45" cy="32" r="3" fill="#757575" />
            <circle cx="761" cy="32" r="3" fill="#757575" />
            <circle cx="45" cy="450" r="3" fill="#757575" />
            <circle cx="761" cy="450" r="3" fill="#757575" />
          </svg>

          {/* Draggable Coloured Skill Pills matching Attachment 3 */}
          {PILL_SPECS.map((spec, idx) => (
            <div
              key={`${spec.label}-${idx}`}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              data-pill-index={idx}
              data-cursor="pointer"
              style={{
                color: spec.color,
                transform: prefersReducedMotion
                  ? `translate3d(${16 + (idx % 2) * 165}px, ${
                      60 + Math.floor(idx / 2) * 46
                    }px, 0)`
                  : `translate3d(-300px, -200px, 0)`,
                willChange: "transform",
              }}
              className="physics-pill absolute left-0 top-0 inline-flex h-[34px] items-center justify-center whitespace-nowrap rounded-[12px] border border-[#4a4a4a] bg-[#333333] px-3.5 text-[12px] font-medium transition-colors duration-150 hover:border-[#757575] hover:bg-[#3a3a3a] sm:h-[52px] sm:rounded-[16px] sm:px-6 sm:text-[16px]"
            >
              {spec.label}
            </div>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
