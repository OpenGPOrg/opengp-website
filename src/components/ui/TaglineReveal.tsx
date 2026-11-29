"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkle } from "@phosphor-icons/react";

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
      className="relative overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--surface-subtle)] py-24 md:py-32"
    >
      {/* Background ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[100px]"
        style={{
          background: "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.4), rgba(6, 182, 212, 0.2), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center gap-2 mb-6">
          <Sparkle size={18} className="text-emerald-400" weight="fill" />
          <span className="caption-3 font-mono font-medium tracking-wider uppercase text-emerald-400">
            OpenGP Core Mission
          </span>
        </div>

        <p className="heading-2 max-w-4xl tracking-tight leading-tight">
          {words.map((word, index) => {
            const isRevealed = reducedMotion || index < activeCount;
            return (
              <span
                key={`${word}-${index}`}
                className="inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: isRevealed ? 1 : 0.22,
                  transform: isRevealed ? "translateY(0)" : "translateY(4px)",
                  color: isRevealed ? "var(--ink-primary)" : "var(--ink-tertiary)",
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
