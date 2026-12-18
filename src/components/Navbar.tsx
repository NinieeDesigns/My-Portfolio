"use client";

import React from "react";
import Link from "next/link";
import { Command, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const { theme, mounted, toggleTheme, setCommandOpen } = useThemeAndSound();

  return (
    <header className="bg-[var(--bg)]">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-current={!isSubpage ? "page" : undefined}
          className="inline-flex min-h-[44px] items-center text-base font-medium tracking-tight text-[var(--text)] transition-colors duration-200 hover:text-[var(--accent)]"
        >
          {PROFILE.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 sm:gap-4"
        >
          <Link
            href={isSubpage ? "/#work" : "#work"}
            className="inline-flex min-h-[44px] items-center px-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)]"
          >
            Work
          </Link>
          <Link
            href={isSubpage ? "/#approach" : "#approach"}
            className="hidden min-h-[44px] items-center px-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)] sm:inline-flex"
          >
            Approach
          </Link>
          <Link
            href={isSubpage ? "/#experience" : "#experience"}
            className="inline-flex min-h-[44px] items-center px-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)]"
          >
            Experience
          </Link>

          <div className="ml-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open quick navigation menu"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--control-border)] bg-[var(--surface-raised)] px-3 text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] active:translate-y-px"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-[var(--control-border)] bg-[var(--surface-raised)] text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] active:translate-y-px"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
