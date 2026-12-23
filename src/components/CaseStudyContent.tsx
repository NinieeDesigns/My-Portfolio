"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { MediaShowcase } from "@/components/MediaShowcase";
import { BlurFade } from "@/components/landing/MotionPrimitives";

export function CaseStudyContent({
  project,
  nextProject,
}: {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}) {
  const prefersReducedMotion = useReducedMotion();

  const tocItems = useMemo(
    () => [
      { id: "overview", label: "Overview" },
      ...project.sections.map((section) => ({
        id: section.id,
        label: section.tocLabel,
      })),
      { id: "outcome", label: "Outcome" },
    ],
    [project.sections]
  );

  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const ids = tocItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleSet = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }
        const firstVisible = ids.find((id) => visibleSet.has(id));
        if (firstVisible) {
          setActiveId(firstVisible);
        }
      },
      {
        rootMargin: "-18% 0px -58% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [tocItems]);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="relative">
      {/* Desktop-only quiet sticky chapter rail confined to article height so it clears the footer divider */}
      <aside
        aria-label="Case study sections"
        className="pointer-events-none absolute bottom-10 left-[max(24px,calc(50%-610px))] top-12 z-20 hidden w-[168px] xl:block"
      >
        <div className="pointer-events-auto sticky top-28 space-y-5">
          <Link
            href="/#work"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#b8b8b8] transition-colors duration-200 hover:text-[#f4f4f4]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>All work</span>
          </Link>

          <nav aria-label="In this case study" className="space-y-1">
            {tocItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex min-h-[36px] w-full cursor-pointer items-center gap-2.5 rounded-[8px] py-1 text-left text-[14px] leading-[1.35] transition-colors duration-150"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: isActive
                        ? project.tabColor
                        : "transparent",
                    }}
                    className="h-4 w-[2px] shrink-0 rounded-full transition-colors duration-200"
                  />
                  <span
                    className={
                      isActive
                        ? "font-medium text-[#f4f4f4]"
                        : "text-[#9f9f9f] group-hover:text-[#e4e4e4]"
                    }
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      <article className="mx-auto w-full max-w-[796px] px-5 pb-10 pt-8 sm:px-0 sm:pb-14 sm:pt-12">
        {/* Back link visible below xl where the side rail is hidden */}
        <div className="mb-6 xl:hidden">
          <Link
            href="/#work"
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#b8b8b8] transition-colors duration-200 hover:text-[#f4f4f4]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to work</span>
          </Link>
        </div>

        {/* Hero Title + Framed Visual + Metadata Strip (Ossai arrangement) */}
        <header className="space-y-6 sm:space-y-8">
          <BlurFade delay={0.02} yOffset={14} className="space-y-4">
            <h1
              style={{ textWrap: "balance" }}
              className="font-akaya text-[40px] leading-[1.06] tracking-[-0.01em] text-[#f4f4f4] sm:text-[58px]"
            >
              {project.title}
            </h1>
            <p
              style={{ textWrap: "pretty" }}
              className="max-w-[54ch] text-[18px] leading-[1.48] text-[#c8c8c8] sm:text-[22px]"
            >
              {project.subtitle}
            </p>
          </BlurFade>

          {/* Immediate framed cover visual */}
          <BlurFade delay={0.08} yOffset={16}>
            <div className="overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#2b2b2b] p-2 sm:p-2.5">
              <div className="overflow-hidden rounded-[12px] bg-[#1a1a1a]">
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  width={project.coverWidth}
                  height={project.coverHeight}
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>
          </BlurFade>

          {/* Compact Metadata Strip right beneath the hero visual */}
          <BlurFade delay={0.12} yOffset={14}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:grid-cols-4 sm:p-6">
              <div>
                <dt className="text-[13px] font-medium text-[#a8a8a8]">
                  Company
                </dt>
                <dd className="mt-1 text-[15px] font-medium text-[#f4f4f4]">
                  {project.company}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-[#a8a8a8]">Role</dt>
                <dd className="mt-1 text-[15px] font-medium text-[#f4f4f4]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-[#a8a8a8]">
                  Timeline
                </dt>
                <dd className="tabular-nums mt-1 text-[15px] font-medium text-[#f4f4f4]">
                  {project.timeline}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-[#a8a8a8]">
                  Platform
                </dt>
                <dd className="mt-1 text-[15px] font-medium text-[#f4f4f4]">
                  {project.platform}
                </dd>
              </div>
            </dl>
          </BlurFade>
        </header>

        {/* Opening Story Hook + Role Summary + Challenge/Direction (Foren storytelling) */}
        <section
          id="overview"
          className="scroll-mt-24 mt-14 space-y-8 sm:mt-20 sm:space-y-10"
        >
          <BlurFade className="max-w-[65ch] space-y-4 text-[16px] leading-[1.7] text-[#c8c8c8] sm:text-[18px]">
            {project.openingHook.map((paragraph) => (
              <p key={paragraph} style={{ textWrap: "pretty" }}>
                {paragraph}
              </p>
            ))}
          </BlurFade>

          <BlurFade className="max-w-[65ch] space-y-2 rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:p-6">
            <h2 className="text-[15px] font-semibold text-[#f4f4f4]">
              My role and scope
            </h2>
            <p
              style={{ textWrap: "pretty" }}
              className="text-[16px] leading-[1.65] text-[#bdbdbd]"
            >
              {project.roleSummary}
            </p>
          </BlurFade>

          <BlurFade className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:p-6">
              <h2 className="font-akaya text-[24px] leading-[1.2] text-[#f4f4f4]">
                The challenge
              </h2>
              <p
                style={{ textWrap: "pretty" }}
                className="mt-3 text-[15px] leading-[1.65] text-[#bdbdbd] sm:text-[16px]"
              >
                {project.challenge}
              </p>
            </div>
            <div className="rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:p-6">
              <h2 className="font-akaya text-[24px] leading-[1.2] text-[#f4f4f4]">
                The direction
              </h2>
              <p
                style={{ textWrap: "pretty" }}
                className="mt-3 text-[15px] leading-[1.65] text-[#bdbdbd] sm:text-[16px]"
              >
                {project.outcome}
              </p>
            </div>
          </BlurFade>
        </section>

        {/* Storytelling Chapters */}
        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-24">
          {project.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 space-y-6 sm:space-y-8"
            >
              <BlurFade className="space-y-4">
                <h2
                  style={{ textWrap: "balance" }}
                  className="font-akaya max-w-[24ch] text-[30px] leading-[1.14] text-[#f4f4f4] sm:text-[40px]"
                >
                  {section.title}
                </h2>

                <div className="max-w-[65ch] space-y-4 text-[16px] leading-[1.7] text-[#c8c8c8] sm:text-[18px]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} style={{ textWrap: "pretty" }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </BlurFade>

              {section.callouts && section.callouts.length > 0 && (
                <BlurFade>
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {section.callouts.map((callout) => (
                      <div
                        key={callout.label}
                        className="rounded-[14px] border border-white/[0.07] bg-[#2b2b2b] p-4 sm:p-5"
                      >
                        <dt className="text-[13px] font-medium text-[#a8a8a8]">
                          {callout.label}
                        </dt>
                        <dd className="mt-1.5 text-[16px] font-semibold text-[#f4f4f4]">
                          {callout.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </BlurFade>
              )}

              {section.pullQuote && (
                <BlurFade>
                  <blockquote
                    style={{ textWrap: "balance" }}
                    className="max-w-[50ch] py-2 font-akaya text-[24px] leading-[1.34] text-[#f4f4f4] sm:text-[30px]"
                  >
                    {section.pullQuote}
                  </blockquote>
                </BlurFade>
              )}

              {section.decisions && section.decisions.length > 0 && (
                <BlurFade>
                  <div
                    className={`grid grid-cols-1 gap-4 ${
                      section.decisions.length === 3
                        ? "sm:grid-cols-1"
                        : "sm:grid-cols-2"
                    }`}
                  >
                    {section.decisions.map((decision) => (
                      <div
                        key={decision.title}
                        className="rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:p-6"
                      >
                        <h3 className="text-[16px] font-semibold text-[#f4f4f4]">
                          {decision.title}
                        </h3>
                        <p
                          style={{ textWrap: "pretty" }}
                          className="mt-2 text-[15px] leading-[1.65] text-[#bdbdbd] sm:text-[16px]"
                        >
                          {decision.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </BlurFade>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <BlurFade>
                  <ul className="max-w-[65ch] space-y-3 rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:p-6">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#c8c8c8] sm:text-[16px]"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: project.tabColor }}
                          className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-[2px]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </BlurFade>
              )}

              {section.media && section.media.length > 0 && (
                <BlurFade>
                  <MediaShowcase items={section.media} />
                </BlurFade>
              )}
            </section>
          ))}
        </div>

        {/* Outcome & What I Learned */}
        <section
          id="outcome"
          className="scroll-mt-24 mt-20 space-y-6 sm:mt-24 sm:space-y-8"
        >
          <BlurFade className="space-y-4">
            <h2
              style={{ textWrap: "balance" }}
              className="font-akaya text-[30px] leading-[1.14] text-[#f4f4f4] sm:text-[40px]"
            >
              Outcome and what I learned
            </h2>
          </BlurFade>

          <BlurFade>
            <ul className="space-y-3 rounded-[16px] border border-white/[0.07] bg-[#2b2b2b] p-5 sm:p-6">
              {project.outcomePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#e0e0e0] sm:text-[16px]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: project.tabColor }}
                    className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-[2px]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </BlurFade>

          <BlurFade className="max-w-[65ch] space-y-4 text-[16px] leading-[1.7] text-[#c8c8c8] sm:text-[18px]">
            {project.learnings.map((paragraph) => (
              <p key={paragraph} style={{ textWrap: "pretty" }}>
                {paragraph}
              </p>
            ))}
          </BlurFade>
        </section>

        {/* Right-aligned Next Case Study Navigation (Ossai arrangement) */}
        <BlurFade className="mt-16 flex flex-col gap-6 pt-4 sm:mt-20 sm:flex-row sm:items-end sm:justify-between">
          <Link
            href="/#work"
            className="hidden min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#b8b8b8] transition-colors duration-200 hover:text-[#f4f4f4] sm:inline-flex"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to selected work</span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex w-full items-center gap-4 rounded-[16px] border border-white/[0.08] bg-[#2b2b2b] p-3.5 transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#333333] sm:w-auto sm:max-w-[440px] sm:p-4"
          >
            <div className="h-[64px] w-[86px] shrink-0 overflow-hidden rounded-[10px] bg-[#1a1a1a] sm:h-[72px] sm:w-[96px]">
              <img
                src={nextProject.cover}
                alt={nextProject.coverAlt}
                width={nextProject.coverWidth}
                height={nextProject.coverHeight}
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-[13px] font-medium text-[#a8a8a8]">
                Next case study
              </span>
              <span className="mt-0.5 block truncate font-akaya text-[24px] leading-[1.15] text-[#f4f4f4]">
                {nextProject.title}
              </span>
              <span className="mt-0.5 line-clamp-1 block text-[13px] text-[#bdbdbd]">
                {nextProject.landingShortDescription}
              </span>
            </div>
            <ArrowRight
              style={{ color: nextProject.tabColor }}
              className="h-5 w-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </BlurFade>
      </article>
    </div>
  );
}
