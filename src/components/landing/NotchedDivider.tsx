"use client";

import React, { useId, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Exact Vector 19 notched/castellated ribbon extracted verbatim from anii.framer.website.
 */
export const FRAMER_VECTOR_19_PATH =
  "M 1521.92 87.109 L 1522 7.145 C 1522.01 3.775 1519.23 1.063 1515.87 1.14 L 1345.14 5.034 C 1341.83 5.11 1339.21 7.856 1339.28 11.169 L 1339.48 19.842 C 1339.55 23.155 1336.93 25.902 1333.62 25.977 L 1303.66 26.661 C 1300.35 26.736 1297.6 24.112 1297.53 20.799 L 1297.33 12.126 C 1297.25 8.813 1294.51 6.189 1291.19 6.264 L 1151.52 9.45 C 1148.21 9.526 1145.58 12.273 1145.66 15.585 L 1145.86 24.258 C 1145.93 27.571 1143.31 30.318 1139.99 30.394 L 1122.41 30.795 C 1119.1 30.87 1116.35 28.246 1116.28 24.933 L 1116.08 16.26 C 1116 12.947 1113.26 10.323 1109.94 10.399 L 976.723 13.437 C 973.41 13.513 970.785 16.259 970.861 19.572 L 971.059 28.245 C 971.134 31.558 968.51 34.305 965.197 34.38 L 933.629 35.1 C 930.316 35.176 927.569 32.552 927.494 29.239 L 927.296 20.566 C 927.22 17.253 924.474 14.629 921.161 14.704 L 754.595 18.503 C 751.282 18.579 748.658 21.326 748.733 24.639 L 748.931 33.312 C 749.007 36.624 746.382 39.371 743.07 39.447 L 641.045 41.774 C 637.732 41.849 634.985 39.225 634.909 35.912 L 634.711 27.239 C 634.636 23.926 631.889 21.302 628.576 21.378 L 524.938 23.741 C 521.625 23.817 519 26.564 519.076 29.877 L 519.274 38.55 C 519.349 41.862 516.725 44.609 513.412 44.685 L 455.49 46.006 C 452.177 46.082 449.43 43.457 449.355 40.144 L 449.157 31.471 C 449.081 28.159 446.335 25.534 443.022 25.61 L 351.753 27.692 C 348.441 27.767 345.816 30.514 345.892 33.827 L 346.09 42.5 C 346.165 45.813 343.541 48.559 340.228 48.635 L 259.716 50.471 C 256.404 50.547 253.657 47.922 253.581 44.61 L 253.383 35.937 C 253.308 32.624 250.561 30 247.248 30.075 L 148.988 32.316 C 145.675 32.392 143.051 35.139 143.126 38.452 L 143.324 47.124 C 143.4 50.437 140.775 53.184 137.463 53.26 L 85.995 54.434 C 82.682 54.509 79.935 51.885 79.859 48.572 L 79.661 39.899 C 79.586 36.586 76.839 33.962 73.526 34.037 L 6.999 35.555 C 3.686 35.63 1.061 38.377 1.137 41.69 L 2.212 88.807 C 2.286 92.069 4.954 94.674 8.216 94.67 L 1515.92 93.102 C 1519.23 93.099 1521.91 90.417 1521.92 87.109 Z";

export function NotchedDivider({
  color,
  gradientFrom,
  gradientTo,
  flipX = false,
}: {
  color?: string;
  gradientFrom?: string;
  gradientTo?: string;
  flipX?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const gradId = useId();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    flipX ? [-36, 36] : [36, -36]
  );

  const hasGradient = Boolean(gradientFrom && gradientTo);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative w-full select-none overflow-hidden py-1"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { x }}
        className={`-mx-12 ${flipX ? "-scale-x-100" : ""}`}
      >
        <svg
          viewBox="0 0 1526 129"
          fill="none"
          preserveAspectRatio="none"
          className="block h-[72px] w-[calc(100%+96px)] sm:h-[104px]"
        >
          {hasGradient && (
            <defs>
              <linearGradient
                id={gradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor={gradientFrom} />
                <stop offset="100%" stopColor={gradientTo} />
              </linearGradient>
            </defs>
          )}
          <path
            d={FRAMER_VECTOR_19_PATH}
            fill={hasGradient ? `url(#${gradId})` : color ?? "#ac7f5e"}
          />
        </svg>
      </motion.div>
    </div>
  );
}
