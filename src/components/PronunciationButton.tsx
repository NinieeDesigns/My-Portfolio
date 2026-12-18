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
        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[var(--control-border)] bg-[var(--surface-raised)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] active:translate-y-px"
      >
        <Volume2
          className={`h-4 w-4 shrink-0 ${
            playing ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
          }`}
          aria-hidden="true"
        />
        <span>
          {playing
            ? "Playing pronunciation…"
            : `Hear my name (${PROFILE.pronunciation})`}
        </span>
      </button>
    </>
  );
}
