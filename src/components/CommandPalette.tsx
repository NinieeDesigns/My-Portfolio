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
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    commandOpen,
    setCommandOpen,
    triggerTick,
    playPronunciation,
  } = useThemeAndSound();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const projectItems: PaletteAction[] = PROJECTS.map((p) => ({
      id: `project-${p.slug}`,
      group: "Case Studies",
      label: `${p.number} · ${p.title}`,
      hint: p.subtitle,
      icon: (
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: p.accentColor }}
        />
      ),
      run: () => {
        triggerTick();
        setCommandOpen(false);
        router.push(`/work/${p.slug}`);
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: "pronounce",
        group: "Actions",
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
        group: "Actions",
        label: `Copy email (${PROFILE.email})`,
        hint: "Clipboard",
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          triggerTick();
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
        group: "Preferences",
        label:
          theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: "Theme",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        run: () => {
          toggleTheme();
          setCommandOpen(false);
        },
      },
      {
        id: "toggle-sound",
        group: "Preferences",
        label: soundEnabled
          ? "Mute subtle UI sound effects"
          : "Enable subtle UI sound effects",
        hint: "Sound",
        icon: <Volume2 className="h-4 w-4" />,
        run: () => {
          toggleSound();
          setCommandOpen(false);
        },
      },
    ];

    const socialItems: PaletteAction[] = PROFILE.socials
      .filter((s) => s.external)
      .map((s) => ({
        id: `social-${s.label}`,
        group: "Links",
        label: `Open ${s.label}`,
        hint: "External",
        icon: <ExternalLink className="h-4 w-4" />,
        run: () => {
          triggerTick();
          setCommandOpen(false);
          window.open(s.href, "_blank", "noopener,noreferrer");
        },
      }));

    return [...projectItems, ...quickActions, ...socialItems];
  }, [
    theme,
    soundEnabled,
    router,
    setCommandOpen,
    triggerTick,
    playPronunciation,
    toggleTheme,
    toggleSound,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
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
      aria-label="Quick command menu"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, copy email, switch theme..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label="Close command menu"
            className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {copiedNotice ? (
            <div className="px-3 py-6 text-center text-sm font-medium text-[var(--accent)]">
              Email copied to clipboard: {PROFILE.email}
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching commands found.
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
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-[var(--surface-elevated)] text-[var(--text)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)]/60"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                          {item.icon}
                        </span>
                        <span className="truncate font-medium">
                          {item.label}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 font-mono-label text-[11px] text-[var(--text-muted)]">
                        <span className="hidden sm:inline">{item.hint}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-elevated)]/50 px-4 py-2 font-mono-label text-[11px] text-[var(--text-muted)]">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
