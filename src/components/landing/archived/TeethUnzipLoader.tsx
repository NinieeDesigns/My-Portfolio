"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Easy-to-swap color palette for the GSAP pixel-arrow teeth-unzip preloader.
 * Colors are pulled directly from the portfolio's dark canvas and accent hues.
 */
export const LOADER_COLORS = {
  curtainBg: "#1b1b1b",
  topOuterBand: "#6557ff",
  topInnerBand: "#cb30e0",
  bottomOuterBand: "#00c3d0",
  bottomInnerBand: "#ffcc00",
} as const;

interface ToothSegment {
  x0: number;
  x1: number;
  high: boolean;
}

function buildToothSegments(maxX: number, isMobile: boolean): ToothSegment[] {
  // Varied castellated widths echoing the portfolio's Vector 19 notched ribbon
  const pattern = isMobile
    ? [46, 22, 56, 20, 40, 26, 52, 22, 44, 24]
    : [78, 34, 96, 28, 64, 40, 88, 32, 72, 36];

  const segs: ToothSegment[] = [];
  let x = -40;
  let i = 0;
  while (x < maxX) {
    const w = pattern[i % pattern.length];
    segs.push({ x0: x, x1: x + w, high: i % 2 === 0 });
    x += w;
    i++;
  }
  return segs;
}

function buildZipLayerPath({
  vw,
  vh,
  tipX,
  midY,
  gap,
  isTop,
  offsetY,
  toothDepth,
  includeClosedTail,
  segments,
}: {
  vw: number;
  vh: number;
  tipX: number;
  midY: number;
  gap: number;
  isTop: boolean;
  offsetY: number;
  toothDepth: number;
  includeClosedTail: boolean;
  segments: ToothSegment[];
}): string {
  const dir = isTop ? -1 : 1;
  const farY = isTop ? -260 : vh + 260;
  const seamOverlap = isTop ? 2 : -2;
  const clampedTip = Math.max(0, Math.min(vw + 120, tipX));
  const openAmt = Math.min(1, clampedTip / Math.max(vw * 0.48, 1));
  const maxOpen = vh * 0.42 * openAmt;
  const bevel = vw < 640 ? 2.5 : 4;
  const taperLen = vw < 640 ? 52 : 90;

  // Baseline peel curve from tip (u=0) toward left edge (u=1)
  const getEdgeY = (x: number, isHigh: boolean) => {
    if (clampedTip <= 1) {
      return midY + seamOverlap + dir * gap;
    }
    const u = Math.max(0, Math.min(1, (clampedTip - x) / clampedTip));
    const curve = maxOpen * Math.pow(u, 1.18) * (1 - 0.1 * Math.sin(u * Math.PI));
    const taper = Math.min(1, Math.max(0, (clampedTip - x) / taperLen));
    const toothSign = isTop ? (isHigh ? 1 : -1) : isHigh ? -1 : 1;
    const tooth = toothDepth * taper * (0.5 + 0.5 * toothSign);
    return midY + dir * (gap + curve) + dir * (offsetY * taper) - dir * tooth;
  };

  if (clampedTip <= 1) {
    if (!includeClosedTail) return "";
    const edgeY = midY + seamOverlap + dir * gap;
    return `M -40 ${farY} L ${vw + 40} ${farY} L ${vw + 40} ${edgeY} L -40 ${edgeY} Z`;
  }

  const pts: string[] = [];

  if (includeClosedTail && clampedTip < vw + 40) {
    const tailY = midY + seamOverlap + dir * gap;
    pts.push(`M -40 ${farY}`);
    pts.push(`L ${vw + 40} ${farY}`);
    pts.push(`L ${vw + 40} ${tailY.toFixed(1)}`);
    pts.push(`L ${clampedTip.toFixed(1)} ${tailY.toFixed(1)}`);
  } else {
    const apexY = getEdgeY(clampedTip, true);
    pts.push(`M -40 ${farY}`);
    pts.push(`L ${clampedTip.toFixed(1)} ${farY}`);
    pts.push(`L ${clampedTip.toFixed(1)} ${apexY.toFixed(1)}`);
  }

  // Walk segments right-to-left along the unzipped lip for crisp stepped gear teeth
  for (let i = segments.length - 1; i >= 0; i--) {
    const seg = segments[i];
    if (seg.x0 >= clampedTip) continue;
    const rx = Math.min(seg.x1, clampedTip);
    const lx = seg.x0;
    const b = Math.min(bevel, Math.max(0, (rx - lx) * 0.2));

    const yEdge = getEdgeY(rx, seg.high);
    const yLeft = getEdgeY(lx, seg.high);

    if (i < segments.length - 1 && rx < clampedTip) {
      pts.push(`L ${(rx + b).toFixed(1)} ${getEdgeY(rx, !seg.high).toFixed(1)}`);
    }
    pts.push(`L ${(rx - b).toFixed(1)} ${yEdge.toFixed(1)}`);
    pts.push(`L ${(lx + b).toFixed(1)} ${yLeft.toFixed(1)}`);
  }

  pts.push("Z");
  return pts.join(" ");
}

export function TeethUnzipLoader() {
  const [done, setDone] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const topInnerRef = useRef<SVGPathElement | null>(null);
  const topOuterRef = useRef<SVGPathElement | null>(null);
  const topCurtainRef = useRef<SVGPathElement | null>(null);
  const botInnerRef = useRef<SVGPathElement | null>(null);
  const botOuterRef = useRef<SVGPathElement | null>(null);
  const botCurtainRef = useRef<SVGPathElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDone(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    const isMobile = vw < 640;
    const midY = vh * 0.5;
    const toothDepth = isMobile ? 17 : 28;
    const bandOuter = isMobile ? 16 : 26;
    const bandInner = isMobile ? 30 : 48;
    const segments = buildToothSegments(vw + 140, isMobile);

    if (svgRef.current) {
      svgRef.current.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
    }

    // Single mutable state object animated directly by GSAP (zero React re-renders per frame)
    const state = {
      cursorX: vw * 0.5,
      cursorY: midY,
      cursorScale: 0.72,
      cursorRot: 0,
      cursorOpacity: 1,
      tipX: 0,
      exitProgress: 0,
    };

    const renderFrame = () => {
      const gap = state.exitProgress * vh * 0.68;

      topCurtainRef.current?.setAttribute(
        "d",
        buildZipLayerPath({
          vw,
          vh,
          tipX: state.tipX,
          midY,
          gap,
          isTop: true,
          offsetY: 0,
          toothDepth,
          includeClosedTail: true,
          segments,
        })
      );
      topOuterRef.current?.setAttribute(
        "d",
        buildZipLayerPath({
          vw,
          vh,
          tipX: state.tipX,
          midY,
          gap,
          isTop: true,
          offsetY: -bandOuter,
          toothDepth,
          includeClosedTail: false,
          segments,
        })
      );
      topInnerRef.current?.setAttribute(
        "d",
        buildZipLayerPath({
          vw,
          vh,
          tipX: state.tipX,
          midY,
          gap,
          isTop: true,
          offsetY: -bandInner,
          toothDepth,
          includeClosedTail: false,
          segments,
        })
      );

      botCurtainRef.current?.setAttribute(
        "d",
        buildZipLayerPath({
          vw,
          vh,
          tipX: state.tipX,
          midY,
          gap,
          isTop: false,
          offsetY: 0,
          toothDepth,
          includeClosedTail: true,
          segments,
        })
      );
      botOuterRef.current?.setAttribute(
        "d",
        buildZipLayerPath({
          vw,
          vh,
          tipX: state.tipX,
          midY,
          gap,
          isTop: false,
          offsetY: -bandOuter,
          toothDepth,
          includeClosedTail: false,
          segments,
        })
      );
      botInnerRef.current?.setAttribute(
        "d",
        buildZipLayerPath({
          vw,
          vh,
          tipX: state.tipX,
          midY,
          gap,
          isTop: false,
          offsetY: -bandInner,
          toothDepth,
          includeClosedTail: false,
          segments,
        })
      );

      if (arrowRef.current) {
        arrowRef.current.style.opacity = String(state.cursorOpacity);
        arrowRef.current.style.transform = `translate3d(${state.cursorX}px, ${state.cursorY}px, 0) rotate(${state.cursorRot}deg) scale(${state.cursorScale})`;
      }
    };

    renderFrame();

    const tl = gsap.timeline({
      onUpdate: renderFrame,
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setDone(true);
      },
    });

    // 1. Center pop on closed studio cover
    tl.to(state, {
      cursorScale: 1,
      duration: 0.25,
      ease: "back.out(1.7)",
    })
      // 2. Glide to the left edge center
      .to(state, {
        cursorX: 10,
        cursorY: midY,
        cursorRot: -14,
        duration: 0.47,
        ease: "power3.inOut",
      })
      // 3. Grab / click press at left seam
      .to(state, {
        cursorScale: 0.82,
        cursorRot: 12,
        duration: 0.07,
        ease: "power2.out",
      })
      .to(state, {
        cursorScale: 1.04,
        cursorRot: 16,
        duration: 0.07,
        ease: "power2.out",
      })
      // 4. Drag rightward across the viewport, unzipping both opposing gear-tooth jaws
      .to(state, {
        cursorX: vw + 52,
        tipX: vw * 1.08,
        duration: 1.02,
        ease: "power2.inOut",
      })
      // Subtle organic vertical tug during drag
      .to(
        state,
        {
          keyframes: [
            { cursorY: midY - (isMobile ? 10 : 18), duration: 0.34, ease: "sine.inOut" },
            { cursorY: midY + (isMobile ? 8 : 14), duration: 0.34, ease: "sine.inOut" },
            { cursorY: midY, duration: 0.34, ease: "sine.inOut" },
          ],
        },
        "<"
      )
      // 5. Peel remaining gear teeth cleanly off top & bottom edges and fade arrow out
      .to(
        state,
        {
          exitProgress: 1,
          duration: 0.56,
          ease: "power3.in",
        },
        "-=0.22"
      )
      .to(
        state,
        {
          cursorOpacity: 0,
          duration: 0.25,
          ease: "power2.out",
        },
        "-=0.35"
      );

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="pointer-events-auto fixed inset-0 z-[10000] overflow-hidden"
    >
      {/* Full-viewport crisp parametric gear-teeth unzipping curtains */}
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {/* Top jaw layers: violet inner teeth → indigo outer teeth → solid charcoal curtain */}
        <path ref={topInnerRef} fill={LOADER_COLORS.topInnerBand} />
        <path ref={topOuterRef} fill={LOADER_COLORS.topOuterBand} />
        <path
          ref={topCurtainRef}
          fill={LOADER_COLORS.curtainBg}
          d="M -40 -260 L 1480 -260 L 1480 452 L -40 452 Z"
        />

        {/* Bottom jaw layers: yellow inner teeth → cyan outer teeth → solid charcoal curtain */}
        <path ref={botInnerRef} fill={LOADER_COLORS.bottomInnerBand} />
        <path ref={botOuterRef} fill={LOADER_COLORS.bottomOuterBand} />
        <path
          ref={botCurtainRef}
          fill={LOADER_COLORS.curtainBg}
          d="M -40 1160 L 1480 1160 L 1480 448 L -40 448 Z"
        />
      </svg>

      {/* Die-cut sticker filter matching PixelCursor.tsx */}
      <svg width="0" height="0" aria-hidden="true" className="fixed">
        <defs>
          <filter
            id="loader-cursor-die"
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
          >
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="1.2"
              result="dilated"
            />
            <feFlood floodColor="#ffffff" floodOpacity="0.95" result="white" />
            <feComposite
              in="white"
              in2="dilated"
              operator="in"
              result="outline"
            />
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="1.5"
              floodColor="#000000"
              floodOpacity="0.4"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Exact customized orange pixel-art arrow dragging the teeth open */}
      <div
        ref={arrowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
        style={{
          transformOrigin: "0px 0px",
          filter: "url(#loader-cursor-die)",
          transform: "translate3d(50vw, 50vh, 0) scale(0.72)",
        }}
      >
        <svg
          width="35"
          height="60"
          viewBox="0 0 7 12"
          shapeRendering="crispEdges"
          className="block h-[48px] w-[28px] sm:h-[60px] sm:w-[35px]"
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
      </div>
    </div>
  );
}
