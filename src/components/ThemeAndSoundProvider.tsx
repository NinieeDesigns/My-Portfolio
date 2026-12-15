"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { playSoftPop, playTick } from "@/lib/sound";

type Theme = "dark" | "light";

interface ThemeAndSoundContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  triggerTick: () => void;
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
  const [soundEnabled, setSoundEnabled] = useState(false);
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

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ap-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      playTick(soundEnabled);
    },
    [soundEnabled]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSoftPop(true);
      }
      return next;
    });
  }, []);

  const triggerTick = useCallback(() => {
    playTick(soundEnabled);
  }, [soundEnabled]);

  const registerPronunciationTrigger = useCallback((fn: () => void) => {
    setPronunciationFn(() => fn);
  }, []);

  const playPronunciation = useCallback(() => {
    if (pronunciationFn) {
      pronunciationFn();
      return;
    }
    const audio = new Audio("/media/audio/name-pronunciation.m4a");
    audio.play().catch(() => {});
  }, [pronunciationFn]);

  return (
    <ThemeAndSoundContext.Provider
      value={{
        theme,
        mounted,
        toggleTheme,
        setTheme,
        soundEnabled,
        toggleSound,
        commandOpen,
        setCommandOpen,
        triggerTick,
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
