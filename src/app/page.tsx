import React from "react";
import { AvatarSplitLoader } from "@/components/landing/AvatarSplitLoader";
import { AmbientParticleBg } from "@/components/landing/AmbientParticleBg";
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
    <div className="relative min-h-screen bg-[#232323] text-[#f4f4f4]">
      <AmbientParticleBg />
      <AvatarSplitLoader />
      <ScrollProgressBar />

      <main className="relative z-10">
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

      <div className="relative z-10">
        <LandingFooter />
      </div>
    </div>
  );
}
