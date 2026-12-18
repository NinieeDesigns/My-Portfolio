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
    title: `${project.title}, ${project.subtitle}`,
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
        <section className="bg-[var(--bg)]">
          <div className="mx-auto max-w-[1000px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
            <Link
              href="/#work"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--control-border)] bg-[var(--surface-raised)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to selected work</span>
            </Link>

            <header className="mt-10 space-y-6">
              <p className="text-base text-[var(--text-muted)]">
                {project.company}, {project.status}
              </p>

              <div className="space-y-4">
                <h1 className="font-display text-4xl leading-[1.06] tracking-tight text-[var(--text)] sm:text-6xl">
                  {project.title}
                </h1>
                <p className="max-w-[60ch] text-lg leading-[1.45] text-[var(--text-muted)] sm:text-xl">
                  {project.summary}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-6 rounded-[12px] bg-[var(--surface)] p-6 sm:grid-cols-4">
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">
                    Role
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">
                    Timeline
                  </dt>
                  <dd className="tabular-nums mt-1 text-sm font-medium text-[var(--text)]">
                    {project.timeline}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">
                    Platform
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.platform}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">
                    Scope
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                    {project.subtitle}
                  </dd>
                </div>
              </dl>
            </header>

            <div className="mt-10 overflow-hidden rounded-[12px] bg-[var(--surface-raised)] p-2">
              <div className="overflow-hidden rounded-[8px] bg-[var(--surface)]">
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  width={project.coverWidth}
                  height={project.coverHeight}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Challenge and Direction */}
        <section className="bg-[var(--surface)]">
          <div className="mx-auto max-w-[1000px] px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="rounded-[12px] bg-[var(--surface-raised)] p-6 sm:p-8">
                <h2 className="font-display text-2xl text-[var(--text)]">
                  The challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-[12px] bg-[var(--surface-raised)] p-6 sm:p-8">
                <h2 className="font-display text-2xl text-[var(--text)]">
                  The direction
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Storytelling Chapters */}
        <section className="bg-[var(--bg)]">
          <div className="mx-auto max-w-[1000px] space-y-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            {project.sections.map((section) => (
              <div key={section.title} className="space-y-6">
                <h2 className="font-display max-w-[26ch] text-3xl leading-[1.12] tracking-tight text-[var(--text)] sm:text-4xl">
                  {section.title}
                </h2>

                <div className="max-w-[65ch] space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {section.callouts && (
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {section.callouts.map((c) => (
                      <div
                        key={c.label}
                        className="rounded-[12px] bg-[var(--surface)] p-5"
                      >
                        <dt className="text-xs font-medium text-[var(--text-muted)]">
                          {c.label}
                        </dt>
                        <dd className="mt-1 text-base font-medium text-[var(--text)]">
                          {c.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {section.bullets && (
                  <ul className="max-w-[65ch] space-y-3 rounded-[12px] bg-[var(--surface)] p-6 text-base leading-relaxed text-[var(--text-muted)]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.media && section.media.length > 0 && (
                  <div className="pt-2">
                    <MediaShowcase items={section.media} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Next Project */}
        <section className="bg-[var(--surface)]">
          <div className="mx-auto max-w-[1000px] px-4 py-16 sm:px-6 lg:px-8">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-6 rounded-[12px] bg-[var(--surface-raised)] p-6 transition-colors duration-200 hover:bg-[var(--bg)]/60 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="space-y-2">
                <span className="text-sm text-[var(--text-muted)]">
                  Next case study
                </span>
                <h2 className="font-display text-3xl text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-4xl">
                  {nextProject.title}
                </h2>
                <p className="max-w-md text-base text-[var(--text-muted)]">
                  {nextProject.subtitle}
                </p>
              </div>
              <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[8px] border border-[var(--control-border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] sm:self-center">
                <span>View case study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
