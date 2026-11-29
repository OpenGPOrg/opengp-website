"use client";

import { useEffect, useRef, useState } from "react";

interface TaglineRevealProps {
  readonly text: string;
}

export function TaglineReveal({ text }: TaglineRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const words = text.split(" ");
  const [activeCount, setActiveCount] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setActiveCount(words.length);
      }
    };
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    if (mediaQuery.matches) {
      return () => mediaQuery.removeEventListener("change", updatePreference);
    }

    let rafId = 0;
    const computeProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.25;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setActiveCount(Math.round(clamped * words.length));
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeProgress);
    };

    computeProgress();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [words.length]);

  return (
    <section
      ref={containerRef}
      aria-label="Core project thesis"
      className="border-y border-[var(--border-hairline)] bg-[var(--surface-subtle)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="heading-3 max-w-[680px] leading-tight">
          {words.map((word, index) => {
            const isRevealed = reducedMotion || index < activeCount;
            return (
              <span
                key={`${word}-${index}`}
                className="inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: isRevealed ? 1 : 0.28,
                }}
              >
                {word}
                {index < words.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
