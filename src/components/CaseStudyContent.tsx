"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  Compass,
  Globe,
  Layers,
  LayoutGrid,
  Lock,
  MapPin,
  MessageSquare,
  Search,
  Shield,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { CaseStudyIconName, ProjectCaseStudy } from "@/data/portfolio";
import { MediaShowcase } from "@/components/MediaShowcase";
import { BlurFade } from "@/components/landing/MotionPrimitives";

function RowIcon({ name }: { name: CaseStudyIconName }) {
  const cls = "h-[18px] w-[18px] text-[#141414]";
  switch (name) {
    case "layers":
      return <Layers className={cls} strokeWidth={2} aria-hidden="true" />;
    case "shield":
      return <Shield className={cls} strokeWidth={2} aria-hidden="true" />;
    case "search":
      return <Search className={cls} strokeWidth={2} aria-hidden="true" />;
    case "bell":
      return <Bell className={cls} strokeWidth={2} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={cls} strokeWidth={2} aria-hidden="true" />;
    case "sliders":
      return <SlidersHorizontal className={cls} strokeWidth={2} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} strokeWidth={2} aria-hidden="true" />;
    case "utensils":
      return <Utensils className={cls} strokeWidth={2} aria-hidden="true" />;
    case "check":
      return <Check className={cls} strokeWidth={2.25} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} strokeWidth={2} aria-hidden="true" />;
    case "map":
      return <MapPin className={cls} strokeWidth={2} aria-hidden="true" />;
    case "lock":
      return <Lock className={cls} strokeWidth={2} aria-hidden="true" />;
    case "layout":
      return <LayoutGrid className={cls} strokeWidth={2} aria-hidden="true" />;
    case "message":
      return <MessageSquare className={cls} strokeWidth={2} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} strokeWidth={2} aria-hidden="true" />;
  }
}

/**
 * Pixel-notched colored badge echoing the portfolio cursor & notched dividers.
 */
function PixelBadge({
  icon,
  color,
}: {
  icon: CaseStudyIconName;
  color: string;
}) {
  return (
    <div className="relative flex h-[40px] w-[40px] shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M8 0H32V4H36V8H40V32H36V36H32V40H8V36H4V32H0V8H4V4H8V0Z"
          fill={color}
        />
      </svg>
      <span className="relative z-10">
        <RowIcon name={icon} />
      </span>
    </div>
  );
}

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

  const hasExtrasRow =
    (project.collaborators && project.collaborators.length > 0) ||
    (project.links && project.links.length > 0);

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

      <article className="mx-auto w-full max-w-[796px] px-5 pb-12 pt-8 sm:px-0 sm:pb-16 sm:pt-12">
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

        {/* Hero Title + Standalone Shadowed Visual + Open Metadata Ledger */}
        <header className="space-y-7 sm:space-y-9">
          <BlurFade delay={0.02} yOffset={14} className="space-y-3">
            <h1
              style={{ textWrap: "balance" }}
              className="font-akaya text-[42px] leading-[1.06] tracking-[-0.01em] text-[#f4f4f4] sm:text-[60px]"
            >
              {project.title}
            </h1>
            <p
              style={{ textWrap: "pretty" }}
              className="max-w-[54ch] text-[18px] leading-[1.45] text-[#c8c8c8] sm:text-[22px]"
            >
              {project.subtitle}
            </p>
          </BlurFade>

          {/* Standalone cover image directly on background with subtle elevation shadow */}
          <BlurFade delay={0.08} yOffset={16}>
            <div className="overflow-hidden rounded-[14px] bg-[#1a1a1a] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <img
                src={project.cover}
                alt={project.coverAlt}
                width={project.coverWidth}
                height={project.coverHeight}
                className="block h-auto w-full object-cover"
              />
            </div>
          </BlurFade>

          {/* Open dashed metadata ledger (no card box) */}
          <BlurFade delay={0.12} yOffset={12}>
            <div className="border-y border-dashed border-white/[0.14] py-6">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                <div>
                  <dt className="text-[13px] text-[#9e9e9e]">Company</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#f4f4f4]">
                    {project.company}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[#9e9e9e]">Role</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#f4f4f4]">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[#9e9e9e]">Year</dt>
                  <dd className="tabular-nums mt-1 text-[15px] font-medium text-[#f4f4f4]">
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[#9e9e9e]">Platform</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#f4f4f4]">
                    {project.platform}
                  </dd>
                </div>
              </dl>

              {hasExtrasRow && (
                <div className="mt-6 flex flex-col gap-4 border-t border-dashed border-white/[0.1] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  {project.collaborators && project.collaborators.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-[#a8a8a8]">
                      <span>Collaborated with</span>
                      {project.collaborators.map((person) => (
                        <a
                          key={person.href}
                          href={person.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 font-medium text-[#f4f4f4] underline decoration-white/30 underline-offset-4 transition-colors duration-200 hover:text-[#00c3d0] hover:decoration-[#00c3d0]"
                        >
                          <span>{person.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : project.linksNote ? (
                    <p className="text-[14px] text-[#9e9e9e]">
                      {project.linksNote}
                    </p>
                  ) : (
                    <span />
                  )}

                  {project.links && project.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[12px] bg-[#f4f4f4] px-4 text-[14px] font-semibold text-[#1f1f1f] transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </BlurFade>
        </header>

        {/* Opening Hook + Open Challenge / Direction Split (no role card, no boxes) */}
        <section
          id="overview"
          className="scroll-mt-24 mt-14 space-y-12 sm:mt-16 sm:space-y-14"
        >
          <BlurFade className="max-w-[62ch] space-y-4 text-[17px] leading-[1.68] text-[#d4d4d4] sm:text-[19px]">
            {project.openingHook.map((paragraph) => (
              <p key={paragraph} style={{ textWrap: "pretty" }}>
                {paragraph}
              </p>
            ))}
          </BlurFade>

          <BlurFade className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12">
            <div>
              <h2 className="font-akaya text-[26px] leading-[1.18] text-[#f4f4f4]">
                The challenge
              </h2>
              <p
                style={{ textWrap: "pretty" }}
                className="mt-2.5 text-[16px] leading-[1.65] text-[#b8b8b8]"
              >
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="font-akaya text-[26px] leading-[1.18] text-[#f4f4f4]">
                The direction
              </h2>
              <p
                style={{ textWrap: "pretty" }}
                className="mt-2.5 text-[16px] leading-[1.65] text-[#b8b8b8]"
              >
                {project.outcome}
              </p>
            </div>
          </BlurFade>
        </section>

        {/* Storytelling Chapters — open layout directly on #232323 */}
        <div className="mt-20 space-y-24 sm:mt-24 sm:space-y-28">
          {project.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 space-y-8 sm:space-y-10"
            >
              <BlurFade className="space-y-3.5">
                <h2
                  style={{ textWrap: "balance" }}
                  className="font-akaya max-w-[24ch] text-[30px] leading-[1.14] text-[#f4f4f4] sm:text-[40px]"
                >
                  {section.title}
                </h2>

                <div className="max-w-[62ch] space-y-3 text-[16px] leading-[1.68] text-[#c8c8c8] sm:text-[18px]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} style={{ textWrap: "pretty" }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </BlurFade>

              {/* Attachment 1 pattern: open dashed-separator rows with pixel-notched icon badges */}
              {section.rows && section.rows.length > 0 && (
                <BlurFade>
                  <div className="divide-y divide-dashed divide-white/[0.14] border-y border-dashed border-white/[0.14]">
                    {section.rows.map((row) => (
                      <div
                        key={row.title}
                        className="flex items-start gap-4 py-5 sm:gap-5 sm:py-6"
                      >
                        {row.index && (
                          <span className="tabular-nums mt-2.5 w-6 shrink-0 font-mono text-[13px] text-[#9a9a9a]">
                            {row.index}
                          </span>
                        )}
                        <PixelBadge icon={row.icon} color={row.color} />
                        <div className="min-w-0 flex-1 pt-0.5">
                          <h3 className="text-[17px] font-semibold leading-[1.3] text-[#f4f4f4]">
                            {row.title}
                          </h3>
                          <p
                            style={{ textWrap: "pretty" }}
                            className="mt-1 max-w-[58ch] text-[15px] leading-[1.6] text-[#b8b8b8] sm:text-[16px]"
                          >
                            {row.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </BlurFade>
              )}

              {/* Attachment 2 pattern: tilted solid-color taped quote/callout strips */}
              {section.tapedQuotes && section.tapedQuotes.length > 0 && (
                <BlurFade className="space-y-8 py-2">
                  {section.tapedQuotes.map((quote) => {
                    const rotation = prefersReducedMotion ? 0 : quote.tilt ?? -0.6;
                    return (
                      <figure
                        key={quote.text}
                        style={{
                          backgroundColor: quote.bg,
                          color: quote.ink,
                          transform: `rotate(${rotation}deg)`,
                        }}
                        className="relative mx-auto max-w-[760px] rounded-[14px] px-6 py-6 shadow-[0_16px_38px_rgba(0,0,0,0.4)] sm:px-9 sm:py-7"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2.5 left-1/2 h-[18px] w-[72px] -translate-x-1/2 rounded-[2px] bg-white/30"
                        />
                        <p className="mb-1.5 text-[13px] font-medium opacity-80">
                          {quote.label}
                        </p>
                        <blockquote
                          style={{ textWrap: "pretty" }}
                          className="text-[18px] font-semibold leading-[1.45] sm:text-[22px]"
                        >
                          {quote.text}
                        </blockquote>
                      </figure>
                    );
                  })}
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

        {/* Outcome & What I Learned — open dashed ledger, zero cards */}
        <section
          id="outcome"
          className="scroll-mt-24 mt-20 space-y-7 sm:mt-24 sm:space-y-8"
        >
          <BlurFade>
            <h2
              style={{ textWrap: "balance" }}
              className="font-akaya text-[30px] leading-[1.14] text-[#f4f4f4] sm:text-[40px]"
            >
              Outcome and what I learned
            </h2>
          </BlurFade>

          <BlurFade>
            <ul className="divide-y divide-dashed divide-white/[0.14] border-y border-dashed border-white/[0.14]">
              {project.outcomePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 py-4 text-[16px] leading-[1.6] text-[#e0e0e0] sm:text-[17px]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: project.tabColor }}
                    className="mt-[9px] h-2 w-2 shrink-0 rounded-[2px]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </BlurFade>

          <BlurFade className="max-w-[62ch] space-y-3 text-[16px] leading-[1.68] text-[#b8b8b8] sm:text-[17px]">
            {project.learnings.map((paragraph) => (
              <p key={paragraph} style={{ textWrap: "pretty" }}>
                {paragraph}
              </p>
            ))}
          </BlurFade>
        </section>

        {/* Open Right-Aligned Next Case Study Block (no card box) */}
        <BlurFade className="mt-16 flex flex-col gap-6 border-t border-dashed border-white/[0.14] pt-10 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/#work"
            className="hidden min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#b8b8b8] transition-colors duration-200 hover:text-[#f4f4f4] sm:inline-flex"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to selected work</span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex w-full items-center gap-4 rounded-[12px] py-2 text-left transition-transform duration-200 ease-out hover:-translate-y-0.5 sm:w-auto sm:max-w-[420px]"
          >
            <div className="h-[62px] w-[82px] shrink-0 overflow-hidden rounded-[10px] bg-[#1a1a1a] shadow-[0_10px_28px_rgba(0,0,0,0.48)] sm:h-[68px] sm:w-[92px]">
              <img
                src={nextProject.cover}
                alt={nextProject.coverAlt}
                width={nextProject.coverWidth}
                height={nextProject.coverHeight}
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-[13px] text-[#9e9e9e]">
                Next case study
              </span>
              <span className="mt-0.5 block truncate font-akaya text-[26px] leading-[1.12] text-[#f4f4f4]">
                {nextProject.title}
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
