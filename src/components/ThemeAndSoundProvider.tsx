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
import {
  playClickSound,
  playHoverSound,
  playLinkPressSound,
  unlockSoundContext,
} from "@/lib/clickSound";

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
  loaderReady: boolean;
  setLoaderReady: (ready: boolean) => void;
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
  const [loaderReady, setLoaderReadyState] = useState(true);
  const [emailToastOpen, setEmailToastOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const lastHoverTickRef = useRef<number>(0);

  const setLoaderReady = useCallback((ready: boolean) => {
    setLoaderReadyState(ready);
  }, []);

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

  // jordanstella.com-inspired hover ticks & woody clicks across interactive UI
  useEffect(() => {
    const INTERACTIVE_SELECTOR =
      'a, button, [role="button"], [data-hero-avatar="true"], .physics-pill';

    const onUnlock = () => unlockSoundContext();

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-no-click-sound="true"]')) return;

      const interactive = target.closest(INTERACTIVE_SELECTOR);
      if (!interactive) return;

      // Ignore internal child node crossings inside the same interactive element
      if (e.relatedTarget instanceof Node && interactive.contains(e.relatedTarget)) {
        return;
      }

      if (e.timeStamp - lastHoverTickRef.current < 85) return;
      lastHoverTickRef.current = e.timeStamp;

      const parent = interactive.parentElement;
      const siblingIndex = parent
        ? Array.from(parent.children).indexOf(interactive)
        : 0;
      playHoverSound(siblingIndex);
    };

    const onPointerDown = (e: PointerEvent) => {
      unlockSoundContext();
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-no-click-sound="true"]')) return;

      const link = target.closest("a");
      if (link && e.button === 0) {
        playLinkPressSound();
        return;
      }

      const tab = target.closest('[role="tab"]');
      if (tab) {
        playClickSound(true);
        return;
      }

      const interactive = target.closest('button, [role="button"], .physics-pill');
      if (interactive) {
        playClickSound(false);
      }
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onUnlock, { passive: true, once: true });
    document.addEventListener("keydown", onUnlock, { passive: true, once: true });

    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onUnlock);
      document.removeEventListener("keydown", onUnlock);
    };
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
        loaderReady,
        setLoaderReady,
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
