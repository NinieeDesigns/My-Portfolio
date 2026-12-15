"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function GreetingBadge() {
  const [greeting, setGreeting] = useState("Hello");

  useEffect(() => {
    const update = () => {
      try {
        const hourStr = new Intl.DateTimeFormat("en-US", {
          timeZone: PROFILE.timezone,
          hour: "numeric",
          hour12: false,
        }).format(new Date());
        const hour = parseInt(hourStr, 10);
        if (hour < 12) setGreeting("Good morning");
        else if (hour < 17) setGreeting("Good afternoon");
        else setGreeting("Good evening");
      } catch {
        setGreeting("Hello");
      }
    };
    update();
  }, []);

  return <span>{greeting}</span>;
}

export function LiveClock() {
  const [timeText, setTimeText] = useState("WAT");

  useEffect(() => {
    const formatTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeText(`Lagos, NG · ${formatted} WAT`);
      } catch {
        setTimeText("Lagos, NG · UTC+1");
      }
    };
    formatTime();
    const id = window.setInterval(formatTime, 30000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="font-mono-label text-xs text-[var(--text-muted)]">{timeText}</span>;
}
