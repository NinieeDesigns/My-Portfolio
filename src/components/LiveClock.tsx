"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function LiveClock() {
  const [timeText, setTimeText] = useState("Lagos, Nigeria");

  useEffect(() => {
    const formatTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeText(`Lagos, Nigeria, ${formatted} WAT`);
      } catch {
        setTimeText("Lagos, Nigeria, UTC+1");
      }
    };
    formatTime();
    const id = window.setInterval(formatTime, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums text-sm text-[var(--text-muted)]">
      {timeText}
    </span>
  );
}
