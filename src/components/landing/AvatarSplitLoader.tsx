"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "@/components/ThemeAndSoundProvider";

const ALL_LOADER_WORKS = [
  { src: "/media/loader-ui/work-1.jpg", alt: "Fraqtion interface preview" },
  { src: "/media/loader-ui/work-2.jpg", alt: "Climify interface preview" },
  { src: "/media/loader-ui/work-3.jpg", alt: "VAIA Aviation interface preview" },
  { src: "/media/loader-ui/work-4.jpg", alt: "JelloStudio interface preview" },
  { src: "/media/loader-ui/work-5.jpg", alt: "Raise Robotics interface preview" },
] as const;

export function AvatarSplitLoader() {
  const [done, setDone] = useState(false);
  const { setLoaderReady } = useThemeAndSound();

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const splitGroupRef = useRef<HTMLDivElement | null>(null);
  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const wholeAvatarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const htmlEl = document.documentElement;
    const backdropNode = backdropRef.current;
    const splitNode = splitGroupRef.current;
    const wholeNode = wholeAvatarRef.current;
    const counterNode = counterRef.current;

    if (prefersReducedMotion) {
      htmlEl.classList.remove("avatar-loader-active");
      setLoaderReady(true);
      setDone(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    htmlEl.classList.add("avatar-loader-active");
    document.body.style.overflow = "hidden";
    setLoaderReady(false);

    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    const isMobile = vw < 640;

    const avatarD = isMobile ? 88 : 116;
    const visibleCount = isMobile ? 4 : 5;
    const cardW = isMobile ? 60 : 108;
    const cardGap = isMobile ? 5 : 8;

    const activeSlots = cardSlotRefs.current
      .slice(0, visibleCount)
      .filter((el): el is HTMLDivElement => Boolean(el));

    const progressState = { value: 0 };
    const updateCounter = () => {
      if (counterNode) {
        counterNode.textContent = `${Math.round(progressState.value)}%`;
      }
    };

    // Seed clean initial GPU states
    gsap.set(splitNode, { scale: 0.88, opacity: 1 });
    gsap.set(activeSlots, {
      width: 0,
      marginLeft: 0,
      opacity: 0,
      scale: 0.84,
    });
    gsap.set(counterNode, { opacity: 1, y: 0 });
    gsap.set(wholeNode, {
      opacity: 0,
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 0,
      scale: 1,
      rotationY: 0,
      transformPerspective: 900,
    });
    gsap.set(backdropNode, { opacity: 1 });

    const revealStart = 0.28;
    const step = 0.26;
    const cardDuration = 0.42;
    const openEnd = revealStart + (visibleCount - 1) * step + cardDuration;
    const holdEnd = openEnd + 0.3;
    const closeDuration = 0.5;
    const closeEnd = holdEnd + closeDuration + (visibleCount - 1) * 0.03;

    let landingTl: gsap.core.Timeline | null = null;

    const tl = gsap.timeline({
      onComplete: () => {
        htmlEl.classList.remove("avatar-loader-active");
        document.body.style.overflow = prevOverflow;
        setLoaderReady(true);
        setDone(true);
      },
    });

    // Beat 1 (0.00 -> 0.28s): Center circular avatar eases in
    tl.to(splitNode, {
      scale: 1,
      duration: 0.28,
      ease: "power3.out",
    });

    // Beat 2: Highlighted UI photos expand ONE BY ONE from the center outward
    activeSlots.forEach((slot, idx) => {
      const startTime = revealStart + idx * step;
      tl.to(
        slot,
        {
          width: cardW,
          marginLeft: idx === 0 ? 0 : cardGap,
          opacity: 1,
          scale: 1,
          duration: cardDuration,
          ease: "power3.out",
        },
        startTime
      );
    });

    tl.to(
      progressState,
      {
        value: 100,
        duration: openEnd - revealStart,
        ease: "power2.inOut",
        onUpdate: updateCounter,
      },
      revealStart
    );

    // Beat 3: Brief hold at 100%
    tl.to({}, { duration: 0.3 }, openEnd);

    // Beat 4: Fade counter & collapse cards cleanly back into the circular avatar
    tl.to(
      counterNode,
      {
        opacity: 0,
        y: 6,
        duration: 0.2,
        ease: "power2.out",
      },
      holdEnd
    );

    for (let idx = visibleCount - 1; idx >= 0; idx--) {
      const slot = activeSlots[idx];
      const reverseOrder = visibleCount - 1 - idx;
      tl.to(
        slot,
        {
          width: 0,
          marginLeft: 0,
          opacity: 0,
          scale: 0.88,
          duration: closeDuration,
          ease: "power3.inOut",
        },
        holdEnd + reverseOrder * 0.03
      );
    }

    // Beat 5: Swap at dead center to 3D coin avatar, trigger Hero entrance & flip home
    tl.call(
      () => {
        if (!wholeNode || !backdropNode) return;

        if (splitNode) splitNode.style.opacity = "0";
        wholeNode.style.opacity = "1";

        // Release Hero entrance animations right as the backdrop lifts
        setLoaderReady(true);

        const target = document.querySelector<HTMLElement>(
          '[data-hero-avatar="true"]'
        );
        const rect = target?.getBoundingClientRect();
        const inViewport =
          rect && rect.width > 0 && rect.bottom > 0 && rect.top < vh;

        gsap.to(backdropNode, {
          opacity: 0,
          duration: 0.54,
          ease: "power2.inOut",
        });

        if (inViewport && rect) {
          const dx = rect.left + rect.width / 2 - vw / 2;
          const dy = rect.top + rect.height / 2 - vh / 2;
          const targetScale = rect.width / avatarD;

          landingTl = gsap.timeline();
          // 1. Glide cleanly straight into exact hero spot first
          landingTl
            .to(wholeNode, {
              x: dx,
              y: dy,
              scale: targetScale,
              duration: 0.66,
              ease: "power3.inOut",
            })
            // 2. Cute seated 3D coin-flip spin in place with subtle lift & settle
            .to(
              wholeNode,
              {
                rotationY: 360,
                duration: 0.72,
                ease: "power2.inOut",
              },
              "+=0.03"
            )
            .to(
              wholeNode,
              {
                keyframes: [
                  { scale: targetScale * 1.08, duration: 0.34, ease: "power2.out" },
                  { scale: targetScale, duration: 0.38, ease: "power2.inOut" },
                ],
              },
              "<"
            );
        } else {
          gsap.to(wholeNode, {
            rotationY: 360,
            scale: 0.78,
            opacity: 0,
            duration: 0.65,
            ease: "power2.inOut",
          });
        }
      },
      [],
      closeEnd
    ).to({}, { duration: 1.44 });

    return () => {
      tl.kill();
      landingTl?.kill();
      if (backdropNode) gsap.killTweensOf(backdropNode);
      if (wholeNode) gsap.killTweensOf(wholeNode);
      htmlEl.classList.remove("avatar-loader-active");
      document.body.style.overflow = prevOverflow;
      setLoaderReady(true);
    };
  }, [setLoaderReady]);

  if (done) return null;

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="pointer-events-auto fixed inset-0 z-[10000] overflow-hidden"
    >
      {/* Solid dark curtain backdrop fading away as the coin avatar lands */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#1d1d1d]"
      />

      {/* Centered split-avatar assembly (exact 50%/50% midline) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={splitGroupRef}
          className="relative flex items-center justify-center will-change-transform"
        >
          {/* Left semicircular half */}
          <div className="relative h-[88px] w-[44px] shrink-0 overflow-hidden sm:h-[116px] sm:w-[58px]">
            <div className="absolute left-0 top-0 h-[88px] w-[88px] overflow-hidden rounded-full border-[3px] border-[#00c3d0] bg-[#e5e5e5] sm:h-[116px] sm:w-[116px] sm:border-4">
              <img
                src={PROFILE.avatarSrc}
                alt="Aniebiet Peter avatar left"
                width={116}
                height={116}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Highlighted UI cards expanding one-by-one between the halves (4 mobile / 5 desktop) */}
          <div className="flex h-[88px] items-center overflow-hidden sm:h-[116px]">
            {ALL_LOADER_WORKS.map((work, idx) => (
              <div
                key={work.src}
                ref={(el) => {
                  cardSlotRefs.current[idx] = el;
                }}
                style={{ width: 0, opacity: 0 }}
                className={`h-[88px] shrink-0 overflow-hidden rounded-[6px] bg-[#2a2a2a] will-change-transform sm:h-[116px] ${
                  idx === 4 ? "hidden sm:block" : "block"
                }`}
              >
                <img
                  src={work.src}
                  alt={work.alt}
                  width={520}
                  height={440}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right semicircular half */}
          <div className="relative h-[88px] w-[44px] shrink-0 overflow-hidden sm:h-[116px] sm:w-[58px]">
            <div className="absolute right-0 top-0 h-[88px] w-[88px] overflow-hidden rounded-full border-[3px] border-[#00c3d0] bg-[#e5e5e5] sm:h-[116px] sm:w-[116px] sm:border-4">
              <img
                src={PROFILE.avatarSrc}
                alt="Aniebiet Peter avatar right"
                width={116}
                height={116}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live percentage counter positioned absolutely below dead center */}
      <span
        ref={counterRef}
        className="tabular-nums pointer-events-none fixed left-1/2 top-[calc(50%+60px)] -translate-x-1/2 text-[13px] font-medium tracking-wider text-[#8e8e8e] sm:top-[calc(50%+78px)] sm:text-[14px]"
      >
        0%
      </span>

      {/* Unified 3D coin avatar swapped in at center for seamless coin-flip flight home */}
      <div
        ref={wholeAvatarRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          transformStyle: "preserve-3d",
        }}
        className="pointer-events-none fixed left-1/2 top-1/2 h-[88px] w-[88px] will-change-transform sm:h-[116px] sm:w-[116px]"
      >
        {/* Front face: portrait */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-[#00c3d0] bg-[#e5e5e5] sm:border-4"
        >
          <img
            src={PROFILE.avatarSrc}
            alt=""
            width={116}
            height={116}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Back face: studio monogram revealed mid coin-flip */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex items-center justify-center rounded-full border-[3px] border-[#00c3d0] bg-[#232323] sm:border-4"
        >
          <span className="font-akaya text-[36px] leading-none text-[#ffcc00] sm:text-[48px]">
            A
          </span>
        </div>
      </div>
    </div>
  );
}
