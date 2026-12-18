import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";

function SecondaryProjectCard({
  project,
  spanClass,
}: {
  project: ProjectCaseStudy;
  spanClass: string;
}) {
  return (
    <article
      className={`${spanClass} flex flex-col justify-between rounded-[12px] bg-[var(--surface-raised)] p-2`}
    >
      <Link
        href={`/work/${project.slug}`}
        className="group flex h-full flex-col justify-between rounded-[8px] p-3 transition-colors duration-200 hover:bg-[var(--bg)]/50 sm:p-4"
      >
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[4px] bg-[var(--surface)]">
            <img
              src={project.landingImage}
              alt={project.landingAlt}
              width={project.landingWidth}
              height={project.landingHeight}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-sm text-[var(--text-muted)]">
              {project.company}, {project.timeline}
            </p>
            <h3 className="font-display text-2xl leading-[1.15] tracking-tight text-[var(--text)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="max-w-[52ch] text-base leading-relaxed text-[var(--text-muted)]">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 pt-2">
          <span className="text-sm text-[var(--text-muted)]">
            {project.role}
          </span>
          <span className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)]">
            <span>Read case study</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function ProjectFolderStack() {
  const leadProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);
  const gridSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Flagship full-width editorial spread */}
      <article className="rounded-[12px] bg-[var(--surface-raised)] p-2 lg:col-span-12">
        <Link
          href={`/work/${leadProject.slug}`}
          className="group grid grid-cols-1 items-center gap-6 rounded-[8px] p-3 transition-colors duration-200 hover:bg-[var(--bg)]/50 sm:p-4 lg:grid-cols-12 lg:gap-10"
        >
          <div className="overflow-hidden rounded-[4px] bg-[var(--surface)] lg:col-span-7">
            <img
              src={leadProject.landingImage}
              alt={leadProject.landingAlt}
              width={leadProject.landingWidth}
              height={leadProject.landingHeight}
              loading="eager"
              className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </div>

          <div className="flex flex-col justify-between space-y-5 lg:col-span-5 lg:py-2">
            <div className="space-y-3">
              <p className="text-sm text-[var(--text-muted)]">
                {leadProject.company}, {leadProject.timeline}
              </p>
              <h3 className="font-display text-3xl leading-[1.1] tracking-tight text-[var(--text)] sm:text-4xl">
                {leadProject.title}
              </h3>
              <p className="text-base leading-relaxed text-[var(--text-muted)]">
                {leadProject.summary}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-[var(--text-muted)]">
                {leadProject.role} across {leadProject.platform.toLowerCase()}
              </p>
              <span className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                <span>Read {leadProject.title} case study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </Link>
      </article>

      {/* Weighted 7 / 5 asymmetric spreads */}
      {secondaryProjects.map((project, idx) => (
        <SecondaryProjectCard
          key={project.slug}
          project={project}
          spanClass={gridSpans[idx] ?? "lg:col-span-6"}
        />
      ))}
    </div>
  );
}
