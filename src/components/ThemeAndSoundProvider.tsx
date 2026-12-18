"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toggleCleanPronunciation } from "@/lib/cleanAudio";
import { playClickSound } from "@/lib/clickSound";

type Theme = "light" | "dark";

interface ThemeAndSoundContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  playPronunciation: () => void;
  registerPronunciationTrigger: (fn: () => void) => void;
}

const ThemeAndSoundContext = createContext<ThemeAndSoundContextValue | null>(
  null
);

export function ThemeAndSoundProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [commandOpen, setCommandOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pronunciationFn, setPronunciationFn] = useState<(() => void) | null>(
    null
  );

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("ap-theme");
      const initial: Theme =
        saved === "light" || saved === "dark" ? saved : "dark";
      setThemeState(initial);
      document.documentElement.setAttribute("data-theme", initial);
    } catch {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  // Subtle tactile click sound on interactive UI presses (skipped on voice button)
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-no-click-sound="true"]')) return;
      const interactive = target.closest(
        'a, button, [role="button"], .physics-pill'
      );
      if (interactive) {
        playClickSound();
      }
    };
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ap-theme", next);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const registerPronunciationTrigger = useCallback((fn: () => void) => {
    setPronunciationFn(() => fn);
  }, []);

  const playPronunciation = useCallback(() => {
    if (pronunciationFn) {
      pronunciationFn();
      return;
    }
    toggleCleanPronunciation("/media/audio/name-pronunciation.m4a", () => {});
  }, [pronunciationFn]);

  return (
    <ThemeAndSoundContext.Provider
      value={{
        theme,
        mounted,
        toggleTheme,
        setTheme,
        commandOpen,
        setCommandOpen,
        playPronunciation,
        registerPronunciationTrigger,
      }}
    >
      {children}
    </ThemeAndSoundContext.Provider>
  );
}

export function useThemeAndSound() {
  const ctx = useContext(ThemeAndSoundContext);
  if (!ctx) {
    throw new Error(
      "useThemeAndSound must be used inside ThemeAndSoundProvider"
    );
  }
  return ctx;
}
