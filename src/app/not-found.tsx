import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar isSubpage />
      <main className="bg-[var(--surface)]">
        <div className="mx-auto flex min-h-[60vh] max-w-[1200px] flex-col items-start justify-center space-y-5 px-4 py-20 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl leading-[1.08] tracking-tight sm:text-6xl">
            That page isn’t here.
          </h1>
          <p className="max-w-[50ch] text-base leading-relaxed text-[var(--text-muted)]">
            The case study or link you followed may have moved. Head back to the
            front page to read the work.
          </p>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ink)] transition-opacity duration-200 hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to portfolio</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
