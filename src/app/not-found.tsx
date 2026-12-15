import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ArchitecturalColumn } from "@/components/ArchitecturalFrame";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar isSubpage />
      <main>
        <ArchitecturalColumn>
          <div className="flex min-h-[60vh] flex-col items-start justify-center space-y-5 py-20">
            <span className="font-mono-label text-xs uppercase tracking-widest text-[var(--accent)]">
              404 · Not Found
            </span>
            <h1 className="font-serif-display text-4xl tracking-tight sm:text-6xl">
              That page isn&apos;t here.
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              The case study or link you followed may have moved. Head back to
              the homepage to explore the work.
            </p>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return home</span>
            </Link>
          </div>
        </ArchitecturalColumn>
      </main>
      <Footer />
    </div>
  );
}
