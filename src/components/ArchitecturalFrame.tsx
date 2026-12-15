import React from "react";

export function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="relative my-16 flex items-center sm:my-20">
      <span
        aria-hidden="true"
        className="font-mono-label -ml-[5px] select-none text-xs text-[var(--text-muted)]"
      >
        +
      </span>
      <div className="h-px flex-1 bg-[var(--border)]" />
      {label && (
        <>
          <span className="px-3 font-mono-label text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
            {label}
          </span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </>
      )}
      <span
        aria-hidden="true"
        className="font-mono-label -mr-[5px] select-none text-xs text-[var(--text-muted)]"
      >
        +
      </span>
    </div>
  );
}

export function ArchitecturalColumn({
  children,
  maxWidth = "max-w-[780px]",
}: {
  children: React.ReactNode;
  maxWidth?: string;
}) {
  return (
    <div
      className={`mx-auto w-full ${maxWidth} border-x border-[var(--rail)] px-5 sm:px-8`}
    >
      {children}
    </div>
  );
}
