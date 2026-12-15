"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

export function ProjectFolderStack() {
  const { triggerTick } = useThemeAndSound();

  return (
    <div className="space-y-8 md:space-y-10">
      {PROJECTS.map((project, index) => {
        const stickyTop = 76 + index * 18;
        return (
          <article
            key={project.slug}
            style={{ top: `${stickyTop}px` }}
            className="md:sticky"
          >
            {/* Folder Tab Notch */}
            <div className="flex items-end justify-between pl-1">
              <div className="inline-flex items-center gap-2 rounded-t-xl border border-b-0 border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                  aria-hidden="true"
                />
                <span className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text)]">
                  {project.number} · {project.title}
                </span>
              </div>
              <span className="hidden pb-1.5 pr-2 font-mono-label text-[11px] text-[var(--text-muted)] sm:inline">
                {project.company} · {project.timeline}
              </span>
            </div>

            {/* Folder Body */}
            <Link
              href={`/work/${project.slug}`}
              onClick={triggerTick}
              className="group relative block overflow-hidden rounded-2xl rounded-tl-none border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] transition-all duration-300 hover:border-[var(--accent)]/60 sm:p-7"
            >
              {/* Subtle project accent top-left radial */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                style={{ backgroundColor: project.accentColor }}
              />

              <div className="relative flex flex-col gap-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="max-w-xl space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-label text-xs text-[var(--text-muted)]">
                        {project.role}
                      </span>
                      <span className="text-[var(--text-muted)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono-label text-xs text-[var(--text-muted)]">
                        {project.platform}
                      </span>
                    </div>
                    <h3 className="font-serif-display text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
                      {project.title}
                      <span className="ml-2 text-lg font-normal italic text-[var(--text-secondary)] sm:text-xl">
                        — {project.subtitle}
                      </span>
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                      {project.summary}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                    <span>Read case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-2.5 py-1 font-mono-label text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Cover Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]">
                  <img
                    src={project.cover}
                    alt={project.coverAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
