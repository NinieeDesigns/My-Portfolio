"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Check, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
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
  openEmailCompose: (e?: React.MouseEvent<HTMLAnchorElement>) => void;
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
  const [emailToastOpen, setEmailToastOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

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

  const openEmailCompose = useCallback(
    (e?: React.MouseEvent<HTMLAnchorElement>) => {
      navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
      setEmailToastOpen(true);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setEmailToastOpen(false);
        toastTimerRef.current = null;
      }, 5500);

      const isCoarsePointer =
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches;

      if (!isCoarsePointer) {
        e?.preventDefault();
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            PROFILE.email
          )}`,
          "_blank",
          "noopener,noreferrer"
        );
      }
    },
    []
  );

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
        openEmailCompose,
      }}
    >
      {children}
      {emailToastOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-[14px] border border-[#4a4a4a] bg-[#2c2c2c] px-4 py-2.5 text-[14px] text-[#f4f4f4] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          <Check className="h-4 w-4 shrink-0 text-[#00c3d0]" aria-hidden="true" />
          <span className="whitespace-nowrap">
            Copied {PROFILE.email}
          </span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="whitespace-nowrap font-medium text-[#00c3d0] underline-offset-2 hover:underline"
          >
            Mail app
          </a>
          <button
            type="button"
            onClick={() => setEmailToastOpen(false)}
            aria-label="Dismiss notification"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#b0b0b0] transition-colors hover:bg-[#3a3a3a] hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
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
