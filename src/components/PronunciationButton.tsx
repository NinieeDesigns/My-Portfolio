"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function PronunciationButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const { registerPronunciationTrigger } = useThemeAndSound();

  const handlePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.currentTime = 0;
      const playPromise = audio.play();
      setPlaying(true);
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setPlaying(false);
        });
      }
    } catch {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    registerPronunciationTrigger(handlePlay);
  }, [registerPronunciationTrigger, handlePlay]);

  return (
    <>
      <audio
        ref={audioRef}
        src={PROFILE.audioSrc}
        preload="metadata"
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={handlePlay}
        aria-pressed={playing}
        aria-label={`Play pronunciation of ${PROFILE.name} (${PROFILE.pronunciation})`}
        className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-all hover:border-[var(--accent)] hover:text-[var(--text)] active:scale-[0.98]"
      >
        {playing ? (
          <span
            className="flex h-3.5 items-end gap-[2px]"
            aria-hidden="true"
          >
            <span className="animate-eq-1 h-full w-[2px] origin-bottom rounded-full bg-[var(--accent)]" />
            <span className="animate-eq-2 h-full w-[2px] origin-bottom rounded-full bg-[var(--accent)]" />
            <span className="animate-eq-3 h-full w-[2px] origin-bottom rounded-full bg-[var(--accent)]" />
            <span className="animate-eq-4 h-full w-[2px] origin-bottom rounded-full bg-[var(--accent)]" />
          </span>
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[var(--accent)] transition-transform group-hover:scale-110" />
        )}
        <span className="font-mono-label tracking-tight">
          ({PROFILE.pronunciation})
        </span>
      </button>
    </>
  );
}
