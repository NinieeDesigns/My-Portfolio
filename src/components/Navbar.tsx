"use client";

import React from "react";
import Link from "next/link";
import { Command, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const {
    theme,
    mounted,
    toggleTheme,
    soundEnabled,
    toggleSound,
    setCommandOpen,
    triggerTick,
  } = useThemeAndSound();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color:rgba(var(--bg-rgb),0.78)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[920px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={triggerTick}
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] font-mono-label text-[11px] font-medium text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
            {PROFILE.shortName}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 sm:gap-2"
        >
          <Link
            href={isSubpage ? "/#work" : "#work"}
            onClick={triggerTick}
            className="rounded-md px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] sm:text-sm"
          >
            Work
          </Link>
          <Link
            href={isSubpage ? "/#approach" : "#approach"}
            onClick={triggerTick}
            className="hidden rounded-md px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] sm:inline-block sm:text-sm"
          >
            Approach
          </Link>
          <Link
            href={isSubpage ? "/#experience" : "#experience"}
            onClick={triggerTick}
            className="rounded-md px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] sm:text-sm"
          >
            Experience
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={triggerTick}
            className="hidden rounded-md px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] sm:inline-block sm:text-sm"
          >
            Email
          </a>

          <div
            className="mx-1 h-4 w-px bg-[var(--border)]"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={toggleSound}
            aria-label={
              soundEnabled
                ? "Mute subtle UI sound effects"
                : "Enable subtle UI sound effects"
            }
            title={
              soundEnabled ? "UI sound effects: On" : "UI sound effects: Off"
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[var(--text-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
          >
            {mounted && soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
            title={
              mounted && theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[var(--text-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              triggerTick();
              setCommandOpen(true);
            }}
            aria-label="Open command menu"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono-label text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
