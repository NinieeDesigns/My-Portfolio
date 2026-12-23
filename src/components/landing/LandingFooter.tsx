"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useThemeAndSound } from "@/components/ThemeAndSoundProvider";
import { BlurFade } from "./MotionPrimitives";

const COUNTER_NAMESPACE = "aniebietpeter-portfolio";
const COUNTER_KEY = "views";
const SESSION_FLAG = "ap-view-counted";

function TikTokIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
    </svg>
  );
}

function ContraIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L14.85 9.15L22 12L14.85 14.85L12 22L9.15 14.85L2 12L9.15 9.15L12 2Z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.67 11.4c.74-.38 1.15-1.04 1.15-1.99 0-1.69-1.26-2.41-3.15-2.41H2v10h5.82c1.99 0 3.4-.93 3.4-2.82 0-1.25-.61-2.29-1.55-2.78ZM4.37 8.9h2.81c.82 0 1.4.27 1.4 1.07 0 .74-.49 1.08-1.31 1.08H4.37V8.9Zm3.06 6.2H4.37v-2.42h3.09c.95 0 1.48.37 1.48 1.24 0 .88-.61 1.18-1.51 1.18ZM19.95 8.18h-4.46V6.96h4.46v1.22Zm2.05 5.45c0-2.61-1.41-4.51-4.08-4.51-2.5 0-4.2 1.81-4.2 4.44 0 2.74 1.62 4.44 4.24 4.44 1.97 0 3.31-.88 3.87-2.68h-2.01c-.28.61-.93 1.01-1.78 1.01-1.22 0-1.98-.66-2.06-2.02h6.01c.01-.21.01-.45.01-.68Zm-6.01-.88c.1-1.06.79-1.85 1.89-1.85 1.08 0 1.78.73 1.86 1.85h-3.75Z" />
    </svg>
  );
}

const FOOTER_SOCIALS = [
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@jurstatechgirl_?_r=1&_t=ZS-9CT1QQKGs30",
    hoverClass: "hover:text-[#ff385c]",
    icon: <TikTokIcon />,
  },
  {
    label: "Contra",
    href: "https://contra.com/aniebiet_peter_r4anoi8c/work",
    hoverClass: "hover:text-[#ffcc00]",
    icon: <ContraIcon />,
  },
  {
    label: "Behance",
    href: "https://www.behance.net/aniebietpeter",
    hoverClass: "hover:text-[#0088ff]",
    icon: <BehanceIcon />,
  },
];

function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let shouldHit = true;

    try {
      shouldHit = !sessionStorage.getItem(SESSION_FLAG);
    } catch {
      shouldHit = false;
    }

    const endpoint = shouldHit
      ? `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
      : `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: { value?: number }) => {
        if (!active) return;
        if (typeof data.value === "number" && Number.isFinite(data.value)) {
          setViews(data.value);
          if (shouldHit) {
            try {
              sessionStorage.setItem(SESSION_FLAG, "1");
            } catch {
              // Ignore storage restrictions
            }
          }
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (failed) return <div className="min-w-[44px]" aria-hidden="true" />;

  return (
    <div
      className="inline-flex min-h-[44px] items-center gap-2"
      title={
        views !== null ? `${views.toLocaleString()} website views` : undefined
      }
      aria-label={
        views !== null ? `${views.toLocaleString()} website views` : undefined
      }
    >
      <Eye className="h-4 w-4 shrink-0 text-[#8e8e8e]" aria-hidden="true" />
      {views !== null ? (
        <span className="font-mono tabular-nums text-[14px] font-medium text-[#00c3d0]">
          {views.toLocaleString()}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="h-4 w-10 rounded bg-white/[0.08]"
        />
      )}
    </div>
  );
}

export function LandingFooter() {
  const { openEmailCompose } = useThemeAndSound();
  return (
    <footer className="mx-auto w-full max-w-[794px] px-5 pb-16 pt-12 sm:px-0 sm:pb-24 sm:pt-16">
      <BlurFade className="space-y-6 sm:space-y-7">
        <h2 className="font-akaya max-w-[640px] text-[28px] leading-[1.2] text-[#f4f4f4] sm:text-[48px] sm:leading-[1.15]">
          Have a good problem to solve? I’d like to hear about it.
        </h2>

        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={openEmailCompose}
            className="inline-flex h-[44px] w-[160px] items-center justify-center rounded-[15px] bg-[#f9f9f9] font-jakarta text-[15px] font-semibold text-[#333333] transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-white active:scale-[0.98] sm:h-[48px] sm:w-[174px] sm:text-[16px]"
          >
            Get in touch
          </a>

          <div
            aria-label="More profiles"
            className="flex items-center gap-3"
          >
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.14] bg-[#303030] text-[#f4f4f4] transition-[transform,color,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#3a3a3a] active:scale-[0.97] ${social.hoverClass}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </BlurFade>

      <div className="mt-12 flex items-center justify-between border-t border-[#3a3a3a] pt-5 sm:mt-14 sm:pt-6">
        <ViewCounter />

        <p className="text-right text-[14px] text-[#a1a1aa] sm:text-[15px]">
          © 2026 {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
