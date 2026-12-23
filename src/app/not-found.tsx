import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AmbientParticleBg } from "@/components/landing/AmbientParticleBg";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { NotchedDivider } from "@/components/landing/NotchedDivider";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-[#232323] text-[#f4f4f4]">
      <AmbientParticleBg />

      <div className="relative z-10">
        <div className="mx-auto w-full max-w-[796px] px-5 pt-7 sm:px-0 sm:pt-16">
          <SiteHeader isHome={false} />
        </div>

        <main>
          <section className="mx-auto flex min-h-[52vh] w-full max-w-[796px] flex-col items-start justify-center px-5 py-16 sm:px-0 sm:py-24">
            <h1
              style={{ textWrap: "balance" }}
              className="font-akaya text-[40px] leading-[1.08] tracking-[-0.01em] text-[#f4f4f4] sm:text-[58px]"
            >
              That page isn’t here.
            </h1>
            <p
              style={{ textWrap: "pretty" }}
              className="mt-4 max-w-[48ch] text-[17px] leading-[1.6] text-[#c8c8c8] sm:text-[19px]"
            >
              The case study or link you followed may have moved. Head back to
              the portfolio to explore the work.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-[15px] bg-[#f9f9f9] px-5 font-jakarta text-[15px] font-semibold text-[#333333] transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Return to portfolio</span>
            </Link>
          </section>

          <NotchedDivider color="#00c3d0" flipX />
        </main>

        <LandingFooter />
      </div>
    </div>
  );
}
