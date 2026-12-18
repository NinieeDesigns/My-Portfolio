"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Moon,
  Search,
  Sun,
  Volume2,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    commandOpen,
    setCommandOpen,
    playPronunciation,
  } = useThemeAndSound();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const projectItems: PaletteAction[] = PROJECTS.map((p) => ({
      id: `project-${p.slug}`,
      label: p.title,
      hint: p.subtitle,
      icon: <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />,
      run: () => {
        setCommandOpen(false);
        router.push(`/work/${p.slug}`);
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: "pronounce",
        label: `Hear name pronunciation (${PROFILE.pronunciation})`,
        hint: "Audio",
        icon: <Volume2 className="h-4 w-4 text-[var(--accent)]" />,
        run: () => {
          playPronunciation();
          setCommandOpen(false);
        },
      },
      {
        id: "copy-email",
        label: `Copy email (${PROFILE.email})`,
        hint: "Clipboard",
        icon: <Copy className="h-4 w-4 text-[var(--text-muted)]" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopiedNotice(true);
          window.setTimeout(() => {
            setCopiedNotice(false);
            setCommandOpen(false);
          }, 700);
        },
      },
      {
        id: "toggle-theme",
        label:
          theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        hint: "Appearance",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-[var(--text-muted)]" />
          ) : (
            <Moon className="h-4 w-4 text-[var(--text-muted)]" />
          ),
        run: () => {
          toggleTheme();
          setCommandOpen(false);
        },
      },
    ];

    const socialItems: PaletteAction[] = PROFILE.socials.map((s) => ({
      id: `social-${s.label}`,
      label: `Open ${s.label}`,
      hint: "External link",
      icon: <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />,
      run: () => {
        setCommandOpen(false);
        window.open(s.href, "_blank", "noopener,noreferrer");
      },
    }));

    return [...projectItems, ...quickActions, ...socialItems];
  }, [theme, router, setCommandOpen, playPronunciation, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setActiveIndex(0);
      setCopiedNotice(false);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [commandOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCommandOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, filtered, activeIndex, setCommandOpen]);

  if (!commandOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation menu"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--scrim)] px-4 pt-20 sm:pt-28"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-[12px] border border-[var(--control-border)] bg-[var(--surface-raised)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <label htmlFor="palette-search" className="sr-only">
            Search case studies and actions
          </label>
          <input
            id="palette-search"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a case study, copy email, or switch theme"
            className="min-h-[44px] w-full rounded-[4px] bg-transparent px-1 text-base text-[var(--text)] placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] text-[var(--text-muted)] transition-colors duration-200 hover:bg-[var(--surface)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {copiedNotice ? (
            <div className="px-4 py-6 text-center text-sm font-medium text-[var(--accent)]">
              Email copied to clipboard: {PROFILE.email}
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching pages or actions found.
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {filtered.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2 text-left text-sm transition-colors duration-150 ${
                        active
                          ? "bg-[var(--surface)] text-[var(--text)]"
                          : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                          {item.icon}
                        </span>
                        <span className="truncate font-medium text-[var(--text)]">
                          {item.label}
                        </span>
                      </span>
                      <span className="hidden shrink-0 text-xs text-[var(--text-muted)] sm:inline">
                        {item.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-xs text-[var(--text-muted)]">
          <span>Up and down arrows to move, Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
