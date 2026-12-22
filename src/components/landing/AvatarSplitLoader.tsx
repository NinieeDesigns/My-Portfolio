"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROFILE } from "@/data/portfolio";

const LOADER_WORKS = [
  { src: "/media/loader-ui/work-1.jpg", alt: "Fraqtion interface preview" },
  { src: "/media/loader-ui/work-2.jpg", alt: "Climify interface preview" },
  { src: "/media/loader-ui/work-3.jpg", alt: "VAIA Aviation interface preview" },
  { src: "/media/loader-ui/work-4.jpg", alt: "JelloStudio interface preview" },
  { src: "/media/loader-ui/work-5.jpg", alt: "Raise Robotics interface preview" },
  { src: "/media/loader-ui/work-6.jpg", alt: "Orange Capitals interface preview" },
] as const;

export function AvatarSplitLoader() {
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const splitGroupRef = useRef<HTMLDivElement | null>(null);
  const reelWindowRef = useRef<HTMLDivElement | null>(null);
  const reelTrackRef = useRef<HTMLDivElement | null>(null);
  const cardImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const wholeAvatarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.documentElement.classList.remove("avatar-loader-active");
      setDone(true);
      return;
    }

    const htmlEl = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    htmlEl.classList.add("avatar-loader-active");
    document.body.style.overflow = "hidden";

    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    const isMobile = vw < 640;

    const avatarD = isMobile ? 88 : 116;
    const cardW = isMobile ? 86 : 132;
    const cardGap = isMobile ? 6 : 8;
    const maxReelW = isMobile
      ? Math.min(vw - 112, 260)
      : Math.min(vw - 180, 560);
    const trackW =
      LOADER_WORKS.length * cardW + (LOADER_WORKS.length - 1) * cardGap;
    const maxScrollX = Math.max(0, trackW - maxReelW);

    const progressState = { value: 0 };
    const updateCounter = () => {
      if (counterRef.current) {
        counterRef.current.textContent = `${Math.round(progressState.value)}%`;
      }
    };

    // Seed initial GPU states synchronously
    gsap.set(splitGroupRef.current, { scale: 0.88, opacity: 1 });
    gsap.set(reelWindowRef.current, { width: 0 });
    gsap.set(reelTrackRef.current, { x: 0 });
    gsap.set(cardImgRefs.current.filter(Boolean), { scale: 1.07 });
    gsap.set(counterRef.current, { opacity: 1, y: 0 });
    gsap.set(wholeAvatarRef.current, {
      opacity: 0,
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 0,
      scale: 1,
    });
    gsap.set(backdropRef.current, { opacity: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        htmlEl.classList.remove("avatar-loader-active");
        document.body.style.overflow = prevOverflow;
        setDone(true);
      },
    });

    // Beat 1 (0.00 -> 0.30s): Center circular avatar eases in
    tl.to(splitGroupRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power3.out",
    })
      // Beat 2 (0.30 -> 1.90s): Avatar halves divide to reveal smooth UI work reel
      .to(
        reelWindowRef.current,
        {
          width: maxReelW,
          duration: 1.15,
          ease: "power3.inOut",
        },
        0.3
      )
      .to(
        reelTrackRef.current,
        {
          x: -maxScrollX,
          duration: 1.55,
          ease: "power2.inOut",
        },
        0.35
      )
      .to(
        cardImgRefs.current.filter(Boolean),
        {
          scale: 1,
          duration: 1.25,
          ease: "power2.out",
          stagger: 0.06,
        },
        0.32
      )
      .to(
        progressState,
        {
          value: 100,
          duration: 1.58,
          ease: "power2.inOut",
          onUpdate: updateCounter,
        },
        0.3
      )
      // Beat 3 (1.90 -> 2.18s): Brief hold at 100%
      .to({}, { duration: 0.28 })
      // Beat 4 (2.18 -> 2.72s): Close halves back into complete circular avatar
      .to(
        counterRef.current,
        {
          opacity: 0,
          y: 6,
          duration: 0.2,
          ease: "power2.out",
        },
        2.18
      )
      .to(
        reelWindowRef.current,
        {
          width: 0,
          duration: 0.54,
          ease: "power3.inOut",
        },
        2.18
      )
      .to(
        reelTrackRef.current,
        {
          x: -maxScrollX * 0.5,
          duration: 0.54,
          ease: "power3.inOut",
        },
        2.18
      )
      // Beat 5 (2.72 -> 3.45s): Swap to single unified avatar & fly straight into hero spot
      .call(
        () => {
          const splitEl = splitGroupRef.current;
          const wholeEl = wholeAvatarRef.current;
          const backdropEl = backdropRef.current;
          if (!wholeEl || !backdropEl) return;

          if (splitEl) splitEl.style.opacity = "0";
          wholeEl.style.opacity = "1";

          const target = document.querySelector<HTMLElement>(
            '[data-hero-avatar="true"]'
          );
          const rect = target?.getBoundingClientRect();
          const inViewport =
            rect && rect.width > 0 && rect.bottom > 0 && rect.top < vh;

          gsap.to(backdropEl, {
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
          });

          if (inViewport && rect) {
            const dx = rect.left + rect.width / 2 - vw / 2;
            const dy = rect.top + rect.height / 2 - vh / 2;
            const targetScale = rect.width / avatarD;

            gsap.to(wholeEl, {
              x: dx,
              y: dy,
              scale: targetScale,
              duration: 0.72,
              ease: "power3.inOut",
            });
          } else {
            gsap.to(wholeEl, {
              scale: 0.78,
              opacity: 0,
              duration: 0.52,
              ease: "power2.inOut",
            });
          }
        },
        [],
        2.72
      )
      // Allow Beat 5 flight to finish cleanly before unmounting
      .to({}, { duration: 0.73 });

    return () => {
      tl.kill();
      gsap.killTweensOf(backdropRef.current);
      gsap.killTweensOf(wholeAvatarRef.current);
      htmlEl.classList.remove("avatar-loader-active");
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading portfolio"
      className="pointer-events-auto fixed inset-0 z-[10000] overflow-hidden"
    >
      {/* Solid dark curtain backdrop that fades away as the avatar flies home */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#1d1d1d]"
      />

      {/* Centered kinetic split-avatar reel assembly (dead center at 50%/50% to match wholeAvatarRef swap 1:1) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={splitGroupRef}
          className="relative flex items-center justify-center will-change-transform"
        >
          {/* Left semicircular half of the circular cyan-ringed avatar */}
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

          {/* Horizontal UI showcase reel expanding straight out of the divided avatar */}
          <div
            ref={reelWindowRef}
            style={{ width: 0 }}
            className="relative h-[88px] shrink-0 overflow-hidden sm:h-[116px]"
          >
            <div
              ref={reelTrackRef}
              className="flex h-full items-center gap-[6px] sm:gap-[8px]"
            >
              {LOADER_WORKS.map((work, idx) => (
                <div
                  key={work.src}
                  className="h-[88px] w-[86px] shrink-0 overflow-hidden rounded-[6px] bg-[#2a2a2a] sm:h-[116px] sm:w-[132px]"
                >
                  <img
                    ref={(el) => {
                      cardImgRefs.current[idx] = el;
                    }}
                    src={work.src}
                    alt={work.alt}
                    width={520}
                    height={440}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover will-change-transform"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right semicircular half of the circular cyan-ringed avatar */}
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

      {/* Live percentage counter positioned absolutely below dead center so it never shifts avatar midline */}
      <span
        ref={counterRef}
        className="tabular-nums pointer-events-none fixed left-1/2 top-[calc(50%+60px)] -translate-x-1/2 text-[13px] font-medium tracking-wider text-[#8e8e8e] sm:top-[calc(50%+78px)] sm:text-[14px]"
      >
        0%
      </span>

      {/* Unified circular avatar swapped in when closing completes for seamless flight */}
      <div
        ref={wholeAvatarRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-1/2 top-1/2 h-[88px] w-[88px] overflow-hidden rounded-full border-[3px] border-[#00c3d0] bg-[#e5e5e5] will-change-transform sm:h-[116px] sm:w-[116px] sm:border-4"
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
    </div>
  );
}
