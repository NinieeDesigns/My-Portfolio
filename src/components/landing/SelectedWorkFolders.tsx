"use client";

import React from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";

function WashiTape({
  color,
  position,
}: {
  color: string;
  position: "top-left" | "bottom-right";
}) {
  const posClass =
    position === "top-left"
      ? "-left-2 -top-2.5 rotate-[-32deg] sm:-left-3 sm:-top-3.5"
      : "-bottom-2.5 -right-2 rotate-[-32deg] sm:-bottom-3.5 sm:-right-3";

  return (
    <svg
      aria-hidden="true"
      width="70"
      height="30"
      viewBox="0 0 70 30"
      fill="none"
      className={`pointer-events-none absolute z-10 w-[48px] sm:w-[70px] ${posClass}`}
    >
      <path
        d="M3 4L67 2L64 26L1 28L3 4Z"
        fill={color}
        fillOpacity="0.48"
      />
    </svg>
  );
}

export function SelectedWorkFolders() {
  // Unified evenly distributed 5-tab row across mobile & desktop
  const tabLeftPcts = [2.5, 21.65, 40.8, 59.95, 79.1];

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[796px] scroll-mt-0 px-5 pb-6 pt-8 sm:px-0 sm:pb-0 sm:pt-12"
    >
      {/*
        Shared synchronized sticky track on BOTH mobile & desktop:
        - Mobile: Heading (24..64, h=40) & Cards (120..568, h=448) -> pt-[96px], bottom-[504px]
        - Desktop: Heading (48..104, h=56) & Cards (210..551, h=341) -> md:pt-[162px], md:bottom-[447px]
      */}
      <div className="relative pt-[96px] md:pt-[162px]">
        <div className="pointer-events-none absolute inset-x-0 bottom-[504px] top-0 z-20 md:bottom-[447px]">
          <div className="pointer-events-auto sticky top-[24px] flex h-[40px] items-center md:top-[48px] md:h-[56px]">
            <h2 className="font-akaya text-[32px] leading-[40px] text-[#f4f4f4] md:text-[48px] md:leading-[56px]">
              Selected work
            </h2>
          </div>
        </div>

        {/* Pure flex-gap column (no space-y margin on cards) so all 5 cards unstick together */}
        <div className="relative flex flex-col gap-10 md:gap-12">
          {PROJECTS.map((project, index) => {
            const leftPct = tabLeftPcts[index] ?? 2.5;

            return (
              <article
                key={project.slug}
                style={{ zIndex: 10 + index }}
                className="sticky top-[120px] m-0 md:top-[210px]"
              >
                {/* Unified 5-tab row visible side-by-side when stacked on both mobile & desktop */}
                <div
                  style={{ left: `${leftPct}%` }}
                  className="pointer-events-none absolute -top-[27px] z-10 w-[18.4%] md:-top-[62px]"
                >
                  <svg
                    viewBox="0 0 159 71"
                    fill="none"
                    className="block h-auto w-full"
                  >
                    <path
                      d="M22 4C24.5 1.5 28 0 31.6 0H127.4C131 0 134.5 1.5 137 4L159 71H0L22 4Z"
                      fill="#333333"
                    />
                  </svg>
                  <span
                    style={{ color: project.tabColor }}
                    className="font-akaya absolute inset-0 flex items-center justify-center pt-0.5 text-[21px] leading-none md:pt-1 md:text-[52px]"
                  >
                    {project.tabNumber}
                  </span>
                </div>

                {/* Fixed-height Folder Card Body (448px mobile / 341px desktop) */}
                <div className="relative flex h-[448px] flex-col justify-between gap-4 rounded-[20px] bg-[#333333] p-5 shadow-[0_-10px_26px_rgba(0,0,0,0.28)] sm:p-8 md:h-[341px] md:flex-row md:items-center md:gap-10 md:px-[56px] md:py-[33px]">
                  {/* Left Copy + CTA (exact Figma 414:3612 copy & 18px desktop description) */}
                  <div className="flex max-w-[300px] flex-col justify-between gap-3.5 md:gap-8">
                    <div className="space-y-2">
                      <h3 className="text-[24px] font-medium leading-[1.2] text-[#f4f4f4] sm:text-[32px]">
                        {project.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.45] text-[#c1c1c1] sm:text-[18px] sm:leading-[26px]">
                        {project.landingShortDescription}
                      </p>
                    </div>

                    <div>
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex h-[42px] items-center justify-center rounded-[15px] bg-[#f9f9f9] px-5 font-jakarta text-[14px] font-semibold text-[#333333] transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-white active:scale-[0.98] sm:h-[48px] sm:px-7 sm:text-[16px]"
                      >
                        View Case Study
                      </Link>
                    </div>
                  </div>

                  {/* Right Project Cover + Taped Corners */}
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Open ${project.title} case study`}
                    className="group relative block w-full shrink-0 md:w-[340px]"
                  >
                    <WashiTape color={project.tabColor} position="top-left" />
                    <WashiTape color={project.tabColor} position="bottom-right" />

                    <div className="relative h-[205px] w-full overflow-hidden rounded-[14px] bg-[#252525] md:h-[275px]">
                      <img
                        src={project.landingImage}
                        alt={project.landingAlt}
                        width={project.landingWidth}
                        height={project.landingHeight}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                </div>
              </article>
            );
          })}

          {/* Subtle dwell beat so all 5 balanced tabs sit flush before scrolling off */}
          <div aria-hidden="true" className="h-[24px] shrink-0 md:h-[32px]" />
        </div>
      </div>
    </section>
  );
}
