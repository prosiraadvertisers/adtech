"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Re-trigger scramble whenever this value changes (e.g. scroll state or hover key). */
  triggerKey?: string | number;
  speedMs?: number;
}

/**
 * Mechanical split-flap / digital code scramble echoing the reference video's
 * glitch-decoding amber "HDG" display code.
 */
export function ScrambleText({
  text,
  className = "",
  triggerKey = 0,
  speedMs = 34,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = window.setInterval(() => {
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "·" || char === "(" || char === ")") return char;
          if (idx < iteration) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);
      iteration += 0.35;

      if (iteration >= text.length) {
        setDisplay(text);
        if (timerRef.current) window.clearInterval(timerRef.current);
      }
    }, speedMs);
  };

  useEffect(() => {
    runScramble();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, triggerKey]);

  return (
    <span
      className={className}
      onMouseEnter={runScramble}
      aria-label={text}
    >
      {display}
    </span>
  );
}
