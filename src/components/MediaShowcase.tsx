"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { MediaItem } from "@/data/portfolio";

function getAspectClass(aspect?: MediaItem["aspect"]) {
  if (aspect === "16/9") return "aspect-video";
  if (aspect === "16/10") return "aspect-[16/10]";
  return "aspect-[4/3]";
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
      <div className="grid grid-cols-1 gap-6">
        {items.map((item) => {
          const aspectClass = getAspectClass(item.aspect);
          if (item.type === "video") {
            return (
              <figure
                key={item.src}
                className="overflow-hidden rounded-[12px] bg-[var(--surface-raised)] p-2"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[8px] bg-[var(--bg)] ${aspectClass}`}
                >
                  <video
                    src={item.src}
                    controls
                    playsInline
                    muted
                    preload="metadata"
                    className="h-full w-full object-contain"
                  >
                    Sorry, your browser does not support embedded video.
                  </video>
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-2 pb-2 pt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  <span>{item.caption}</span>
                  <span className="shrink-0 text-xs text-[var(--text-muted)]">
                    Video
                  </span>
                </figcaption>
              </figure>
            );
          }

          const imgIdx = imageItems.findIndex((img) => img.src === item.src);
          return (
            <figure
              key={item.src}
              className="group overflow-hidden rounded-[12px] bg-[var(--surface-raised)] p-2"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(imgIdx)}
                aria-label={`Inspect image: ${item.alt}`}
                className="relative block w-full overflow-hidden rounded-[8px] bg-[var(--surface)] text-left"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width ?? 1189}
                  height={item.height ?? 876}
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.01]"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-[8px] bg-[var(--surface-raised)] px-2.5 py-1 text-xs font-medium text-[var(--text)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </button>
              <figcaption className="px-2 pb-2 pt-3 text-sm leading-relaxed text-[var(--text-muted)]">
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--scrim)] p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-[12px] border border-[var(--control-border)] bg-[var(--surface-raised)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2 text-sm text-[var(--text-muted)]">
              <span className="tabular-nums">
                {(lightboxIndex ?? 0) + 1} of {imageItems.length}
              </span>
              <div className="flex items-center gap-2">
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
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface)]"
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
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface)]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-[var(--bg)] p-3 sm:p-6">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width ?? 1189}
                height={activeImage.height ?? 876}
                className="max-h-[68vh] w-auto max-w-full rounded-[4px] object-contain"
              />
            </div>

            <div className="border-t border-[var(--line)] px-4 py-3 text-sm text-[var(--text-muted)]">
              {activeImage.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
