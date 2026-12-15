"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { MediaItem } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

function getAspectClass(aspect?: MediaItem["aspect"]) {
  if (aspect === "16/9") return "aspect-video";
  if (aspect === "16/10") return "aspect-[16/10]";
  return "aspect-[4/3]";
}

export function MediaShowcase({ items }: { items: MediaItem[] }) {
  const { triggerTick } = useThemeAndSound();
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
                className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]"
              >
                <div className={`relative w-full bg-black ${aspectClass}`}>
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
                <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--border)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  <span>{item.caption}</span>
                  <span className="shrink-0 rounded border border-[var(--border)] px-2 py-0.5 font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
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
              className="group overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]"
            >
              <button
                type="button"
                onClick={() => {
                  triggerTick();
                  setLightboxIndex(imgIdx);
                }}
                aria-label={`Inspect image: ${item.alt}`}
                className={`relative block w-full overflow-hidden bg-[var(--surface-elevated)] text-left ${aspectClass}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono-label text-[11px] text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  <span>Expand</span>
                </span>
              </button>
              <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121216]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-zinc-300">
              <span className="font-mono-label">
                {(lightboxIndex ?? 0) + 1} / {imageItems.length}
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
                      className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % imageItems.length
                        )
                      }
                      aria-label="Next image"
                      className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-black p-2 sm:p-4">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="border-t border-white/10 px-4 py-3 text-xs text-zinc-300 sm:text-sm">
              {activeImage.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
