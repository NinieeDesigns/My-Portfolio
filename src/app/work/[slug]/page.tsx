import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/portfolio";
import { AmbientParticleBg } from "@/components/landing/AmbientParticleBg";
import { ScrollProgressBar } from "@/components/landing/MotionPrimitives";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { NotchedDivider } from "@/components/landing/NotchedDivider";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { CaseStudyContent } from "@/components/CaseStudyContent";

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
    openGraph: {
      title: `${project.title} — Aniebiet Peter`,
      description: project.summary,
      type: "article",
      images: [
        {
          url: project.cover,
          width: project.coverWidth,
          height: project.coverHeight,
          alt: project.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Aniebiet Peter`,
      description: project.summary,
      images: [project.cover],
    },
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
    <div className="relative min-h-screen bg-[#232323] text-[#f4f4f4]">
      <AmbientParticleBg />
      <ScrollProgressBar />

      <div className="relative z-10">
        <div className="mx-auto w-full max-w-[796px] px-5 pt-7 sm:px-0 sm:pt-16">
          <SiteHeader isHome={false} />
        </div>

        <main>
          <CaseStudyContent project={project} nextProject={nextProject} />
          <NotchedDivider color="#00c3d0" flipX />
        </main>

        <LandingFooter />
      </div>
    </div>
  );
}
