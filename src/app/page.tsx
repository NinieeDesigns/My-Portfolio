import React from "react";
import { AvatarSplitLoader } from "@/components/landing/AvatarSplitLoader";
import { ScrollProgressBar } from "@/components/landing/MotionPrimitives";
import { HeroSection } from "@/components/landing/HeroSection";
import { NotchedDivider } from "@/components/landing/NotchedDivider";
import { WorkPhysicsTray } from "@/components/landing/WorkPhysicsTray";
import { SelectedWorkFolders } from "@/components/landing/SelectedWorkFolders";
import { ApproachSection } from "@/components/landing/ApproachSection";
import { ExperienceSection } from "@/components/landing/ExperienceSection";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#232323] text-[#f4f4f4]">
      <AvatarSplitLoader />
      <ScrollProgressBar />

      <main>
        <HeroSection />

        <NotchedDivider
          gradientFrom="#6557ff"
          gradientTo="#5d54ff"
          flipX
        />

        <WorkPhysicsTray />

        <NotchedDivider color="#ac7f5e" />

        <SelectedWorkFolders />

        <ApproachSection />

        <ExperienceSection />

        <NotchedDivider color="#00c3d0" flipX />
      </main>

      <LandingFooter />
    </div>
  );
}
