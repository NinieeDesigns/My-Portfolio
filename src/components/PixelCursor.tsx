"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Pixel-art custom cursor extracted verbatim from owoetoni.com:
 * - Zero-lag translate3d pointer tracking
 * - Crisp #cursor-die white sticker die-cut outline + subtle drop shadow
 * - Orange pixel pointer arrow (default) & yellow pixel pointing hand (links/buttons)
 * - Springy scale(0.82) press feedback
 */
export function PixelCursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("has-pixel-cursor");

    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, [role="button"], input, textarea, select, summary, [data-cursor="pointer"], .physics-pill'
        )
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
      setIsPointer(isInteractiveTarget(e.target));
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);
    const onMouseLeave = () => setVisible(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-pixel-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const scale = isPressed ? 0.82 : isPointer ? 1.05 : 1;

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" className="fixed">
        <defs>
          <filter id="cursor-die" x="-40%" y="-40%" width="180%" height="180%">
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="1.2"
              result="dilated"
            />
            <feFlood floodColor="#ffffff" floodOpacity="0.92" result="white" />
            <feComposite in="white" in2="dilated" operator="in" result="outline" />
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="1.5"
              floodColor="#000000"
              floodOpacity="0.35"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.25s ease-out",
          willChange: "transform",
          transform: "translate3d(-100px, -100px, 0)",
        }}
      >
        <div
          style={{
            transformOrigin: "2px 2px",
            transform: `scale(${scale})`,
            transition: "transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)",
            filter: "url(#cursor-die)",
            width: "34px",
            height: "34px",
          }}
        >
          {isPointer ? (
            <svg
              width="33.6"
              height="38.4"
              viewBox="0 0 14 16"
              shapeRendering="crispEdges"
              style={{ marginLeft: "-11px", display: "block" }}
            >
              <rect x="4" y="0" width="1" height="1" fill="#1A1714" />
              <rect x="5" y="0" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="1" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="1" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="1" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="1" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="2" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="2" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="2" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="2" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="3" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="3" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="3" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="3" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="4" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="4" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="4" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="4" width="1" height="1" fill="#1A1714" />
              <rect x="7" y="4" width="1" height="1" fill="#1A1714" />
              <rect x="8" y="4" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="5" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="5" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="5" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="5" width="1" height="1" fill="#1A1714" />
              <rect x="7" y="5" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="5" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="5" width="1" height="1" fill="#1A1714" />
              <rect x="10" y="5" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="6" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="6" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="7" y="6" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="6" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="10" y="6" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="12" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="2" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="7" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="7" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="7" y="7" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="7" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="10" y="7" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="12" y="7" width="1" height="1" fill="#FFD34D" />
              <rect x="13" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="8" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="2" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="3" y="8" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="12" y="8" width="1" height="1" fill="#FFD34D" />
              <rect x="13" y="8" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="9" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="2" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="3" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="4" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="12" y="9" width="1" height="1" fill="#FFD34D" />
              <rect x="13" y="9" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="10" width="1" height="1" fill="#1A1714" />
              <rect x="2" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="3" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="4" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="12" y="10" width="1" height="1" fill="#FFD34D" />
              <rect x="13" y="10" width="1" height="1" fill="#1A1714" />
              <rect x="2" y="11" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="4" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="12" y="11" width="1" height="1" fill="#FFD34D" />
              <rect x="13" y="11" width="1" height="1" fill="#1A1714" />
              <rect x="2" y="12" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="4" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="12" width="1" height="1" fill="#FFD34D" />
              <rect x="12" y="12" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="13" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="5" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="13" width="1" height="1" fill="#FFD34D" />
              <rect x="12" y="13" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="14" width="1" height="1" fill="#1A1714" />
              <rect x="5" y="14" width="1" height="1" fill="#FFD34D" />
              <rect x="6" y="14" width="1" height="1" fill="#FFD34D" />
              <rect x="7" y="14" width="1" height="1" fill="#FFD34D" />
              <rect x="8" y="14" width="1" height="1" fill="#FFD34D" />
              <rect x="9" y="14" width="1" height="1" fill="#FFD34D" />
              <rect x="10" y="14" width="1" height="1" fill="#FFD34D" />
              <rect x="11" y="14" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="5" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="6" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="7" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="8" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="9" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="10" y="15" width="1" height="1" fill="#1A1714" />
              <rect x="11" y="15" width="1" height="1" fill="#1A1714" />
            </svg>
          ) : (
            <svg
              width="21"
              height="36"
              viewBox="0 0 7 12"
              shapeRendering="crispEdges"
              style={{ display: "block" }}
            >
              <rect x="0" y="0" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="1" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="1" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="2" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="2" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="2" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="3" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="3" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="3" width="1" height="1" fill="#E65F2E" />
              <rect x="3" y="3" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="4" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="4" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="4" width="1" height="1" fill="#E65F2E" />
              <rect x="3" y="4" width="1" height="1" fill="#E65F2E" />
              <rect x="4" y="4" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="5" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="5" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="5" width="1" height="1" fill="#E65F2E" />
              <rect x="3" y="5" width="1" height="1" fill="#E65F2E" />
              <rect x="4" y="5" width="1" height="1" fill="#E65F2E" />
              <rect x="5" y="5" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="6" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="6" width="1" height="1" fill="#E65F2E" />
              <rect x="3" y="6" width="1" height="1" fill="#E65F2E" />
              <rect x="4" y="6" width="1" height="1" fill="#E65F2E" />
              <rect x="5" y="6" width="1" height="1" fill="#E65F2E" />
              <rect x="6" y="6" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="7" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="7" width="1" height="1" fill="#E65F2E" />
              <rect x="3" y="7" width="1" height="1" fill="#E65F2E" />
              <rect x="4" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="5" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="6" y="7" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="8" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="8" width="1" height="1" fill="#E65F2E" />
              <rect x="2" y="8" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="8" width="1" height="1" fill="#E65F2E" />
              <rect x="4" y="8" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="9" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="9" width="1" height="1" fill="#1A1714" />
              <rect x="3" y="9" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="9" width="1" height="1" fill="#E65F2E" />
              <rect x="5" y="9" width="1" height="1" fill="#1A1714" />
              <rect x="0" y="10" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="10" width="1" height="1" fill="#1A1714" />
              <rect x="5" y="10" width="1" height="1" fill="#E65F2E" />
              <rect x="6" y="10" width="1" height="1" fill="#1A1714" />
              <rect x="4" y="11" width="1" height="1" fill="#1A1714" />
              <rect x="5" y="11" width="1" height="1" fill="#1A1714" />
              <rect x="1" y="3" width="1" height="2" fill="#fff" fillOpacity="0.7" />
            </svg>
          )}
        </div>
      </div>
    </>
  );
}
