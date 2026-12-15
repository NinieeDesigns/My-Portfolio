import React from "react";
import { PROFILE } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroShaderCanvas } from "@/components/HeroShaderCanvas";
import { GreetingBadge } from "@/components/LiveClock";
import { PronunciationButton } from "@/components/PronunciationButton";
import { HeroActions } from "@/components/HeroActions";
import { ProjectFolderStack } from "@/components/ProjectFolderStack";
import { ExperienceAccordion } from "@/components/ExperienceAccordion";
import {
  ArchitecturalColumn,
  SectionDivider,
} from "@/components/ArchitecturalFrame";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />

      {/* Hero with Ambient Three.js Volumetric Shader */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <HeroShaderCanvas />

        <div className="relative z-10 mx-auto max-w-[780px] border-x border-[var(--rail)] px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-3 py-1 font-mono-label text-[11px] text-[var(--text-secondary)] backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              <GreetingBadge />
              <span aria-hidden="true">·</span>
              <span>{PROFILE.role}</span>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <h1 className="font-serif-display text-4xl leading-[1.08] tracking-tight text-[var(--text)] sm:text-6xl">
                  I&apos;m{" "}
                  <span className="text-[var(--accent)]">{PROFILE.name}</span>
                </h1>
                <PronunciationButton />
              </div>

              <p className="max-w-2xl text-lg leading-relaxed text-[var(--text)] sm:text-xl">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="max-w-xl space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {PROFILE.bioParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <HeroActions />
          </div>
        </div>
      </section>

      {/* Main Architectural Content Column */}
      <main>
        <ArchitecturalColumn>
          {/* Selected Work */}
          <section id="work" className="scroll-mt-20 pt-14 sm:pt-16">
            <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-widest text-[var(--accent)]">
                  01 · Selected Work
                </p>
                <h2 className="font-serif-display mt-1 text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
                  A little of what goes into the work
                </h2>
              </div>
              <p className="font-mono-label text-xs text-[var(--text-muted)]">
                05 CASE STUDIES
              </p>
            </div>

            <ProjectFolderStack />
          </section>

          <SectionDivider label="How I Approach Design" />

          {/* Approach */}
          <section id="approach" className="scroll-mt-20">
            <div className="space-y-6">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-widest text-[var(--accent)]">
                  02 · Philosophy
                </p>
                <h2 className="font-serif-display mt-1 text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
                  {PROFILE.approach.heading}
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                <p className="font-medium text-[var(--text)]">
                  {PROFILE.approach.lead}
                </p>
                {PROFILE.approach.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                {PROFILE.approach.principles.map((item) => (
                  <div
                    key={item.index}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <span className="font-mono-label text-xs text-[var(--accent)]">
                      {item.index}
                    </span>
                    <h3 className="mt-2 text-sm font-semibold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SectionDivider label="Experience" />

          {/* Experience */}
          <section id="experience" className="scroll-mt-20">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-widest text-[var(--accent)]">
                  03 · Timeline
                </p>
                <h2 className="font-serif-display mt-1 text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
                  Experience
                </h2>
              </div>
              <p className="font-mono-label text-xs text-[var(--text-muted)]">
                2022 → PRESENT
              </p>
            </div>

            <ExperienceAccordion />
          </section>

          <SectionDivider label="Practice & Tools" />

          {/* Capabilities & Tools */}
          <section className="pb-16 sm:pb-20">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-mono-label text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Core Focus
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {PROFILE.capabilities.disciplines.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-mono-label text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Tools
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {PROFILE.capabilities.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-label text-xs text-[var(--text-secondary)]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </ArchitecturalColumn>
      </main>

      <Footer />
    </div>
  );
}
