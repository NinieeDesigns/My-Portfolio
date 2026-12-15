import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import {
  ArchitecturalColumn,
  SectionDivider,
} from "@/components/ArchitecturalFrame";
import { MediaShowcase } from "@/components/MediaShowcase";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar isSubpage />

      <main>
        <ArchitecturalColumn maxWidth="max-w-[920px]">
          <div className="py-10 sm:py-14">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to selected work</span>
            </Link>

            {/* Case Study Header */}
            <header className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono-label text-[11px] uppercase tracking-wider text-[var(--text)]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  {project.number} · {project.company}
                </span>
                <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono-label text-[11px] text-[var(--text-muted)]">
                  {project.status}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-serif-display text-4xl leading-[1.08] tracking-tight text-[var(--text)] sm:text-6xl">
                  {project.title}
                </h1>
                <p className="text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
                  {project.summary}
                </p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-4">
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    Timeline
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    Platform
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.platform}
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.tags[0]}
                  </p>
                </div>
              </div>
            </header>

            {/* Hero Cover */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--card-shadow)]">
              <div className="aspect-[16/10] w-full bg-[var(--surface-elevated)]">
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Challenge & Outcome Summary */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <p className="font-mono-label text-[11px] uppercase tracking-widest text-[var(--accent)]">
                  The Challenge
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <p className="font-mono-label text-[11px] uppercase tracking-widest text-[var(--accent)]">
                  The Direction
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.outcome}
                </p>
              </div>
            </div>

            {/* Storytelling Sections */}
            <div className="mt-14 space-y-16">
              {project.sections.map((section) => (
                <section key={section.eyebrow} className="space-y-6">
                  <div className="max-w-2xl space-y-3">
                    <p className="font-mono-label text-xs uppercase tracking-widest text-[var(--accent)]">
                      {section.eyebrow}
                    </p>
                    <h2 className="font-serif-display text-2xl tracking-tight text-[var(--text)] sm:text-4xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {section.callouts && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {section.callouts.map((c) => (
                        <div
                          key={c.label}
                          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                        >
                          <p className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                            {c.label}
                          </p>
                          <p className="mt-1 text-base font-semibold text-[var(--text)]">
                            {c.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="max-w-2xl space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.accentColor }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.media && section.media.length > 0 && (
                    <div className="pt-2">
                      <MediaShowcase items={section.media} />
                    </div>
                  )}
                </section>
              ))}
            </div>

            <SectionDivider label="Next Case Study" />

            {/* Next Project Card */}
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--accent)] sm:flex-row sm:items-center sm:p-8"
            >
              <div className="space-y-2">
                <span className="font-mono-label text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Next · {nextProject.number}
                </span>
                <h3 className="font-serif-display text-3xl text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-4xl">
                  {nextProject.title}
                </h3>
                <p className="max-w-md text-sm text-[var(--text-secondary)]">
                  {nextProject.subtitle}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] sm:self-center">
                <span>View case study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </ArchitecturalColumn>
      </main>

      <Footer />
    </div>
  );
}
