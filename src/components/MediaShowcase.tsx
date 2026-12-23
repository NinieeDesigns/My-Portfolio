"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { MediaItem } from "@/data/portfolio";

function AutoScrollVideo({ item }: { item: MediaItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVisibleRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const tryPlay = () => {
      if (!isVisibleRef.current) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        }
      },
      {
        threshold: 0.2,
        rootMargin: "120px 0px 120px 0px",
      }
    );

    observer.observe(video);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.pause();
    };
  }, [prefersReducedMotion]);

  return (
    <figure className="overflow-hidden rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-2 sm:p-2.5">
      <div className="overflow-hidden rounded-[10px] bg-[#161616]">
        <video
          ref={videoRef}
          src={item.src}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          aria-label={item.alt}
          className="mx-auto block h-auto max-h-[76vh] w-full object-contain"
        />
      </div>
      <figcaption className="px-2 pb-1.5 pt-3 text-[14px] leading-[1.55] text-[#a8a8a8]">
        {item.caption}
      </figcaption>
    </figure>
  );
}

export function MediaShowcase({ items }: { items: MediaItem[] }) {
  const imageItems = useMemo(
    () => items.filter((item) => item.type === "image"),
    [items]
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % imageItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + imageItems.length) % imageItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, imageItems.length]);

  const activeImage =
    lightboxIndex !== null ? imageItems[lightboxIndex] : null;

  return (
    <>
      <div className="space-y-6 sm:space-y-8">
        {items.map((item) => {
          if (item.type === "video") {
            return <AutoScrollVideo key={item.src} item={item} />;
          }

          const imgIdx = imageItems.findIndex((img) => img.src === item.src);
          return (
            <figure
              key={item.src}
              className="group overflow-hidden rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-2 sm:p-2.5"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(imgIdx)}
                aria-label={`Inspect image: ${item.alt}`}
                className="relative block w-full cursor-pointer overflow-hidden rounded-[10px] bg-[#1b1b1b] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c3d0]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width ?? 1189}
                  height={item.height ?? 876}
                  loading="lazy"
                  className="block h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.01]"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-[8px] border border-white/[0.12] bg-[#232323]/90 px-2.5 py-1 text-[12px] font-medium text-[#f4f4f4] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </button>
              <figcaption className="px-2 pb-1.5 pt-3 text-[14px] leading-[1.55] text-[#a8a8a8]">
                {item.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0c0c0c]/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-[16px] border border-white/[0.12] bg-[#2b2b2b]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2 text-[14px] text-[#a8a8a8]">
              <span className="tabular-nums">
                {(lightboxIndex ?? 0) + 1} of {imageItems.length}
              </span>
              <div className="flex items-center gap-1.5">
                {imageItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + imageItems.length) %
                              imageItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[10px] text-[#f4f4f4] transition-colors duration-150 hover:bg-[#3a3a3a]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % imageItems.length
                        )
                      }
                      aria-label="Next image"
                      className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[10px] text-[#f4f4f4] transition-colors duration-150 hover:bg-[#3a3a3a]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[10px] text-[#f4f4f4] transition-colors duration-150 hover:bg-[#3a3a3a]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-[#181818] p-3 sm:p-6">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width ?? 1189}
                height={activeImage.height ?? 876}
                className="max-h-[68vh] w-auto max-w-full rounded-[6px] object-contain"
              />
            </div>

            <div className="border-t border-white/[0.08] px-4 py-3 text-[14px] leading-[1.5] text-[#c8c8c8]">
              {activeImage.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
