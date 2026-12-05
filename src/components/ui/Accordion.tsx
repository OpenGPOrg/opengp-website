"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { FaqItem } from "@/data/faq";

interface AccordionProps {
  readonly items: readonly FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border-hairline)] rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-xl overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="interactive-surface flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.03]"
              >
                <span className={`title-3 font-semibold transition-colors ${isOpen ? "text-emerald-400" : "text-[var(--ink-primary)]"}`}>
                  {item.question}
                </span>
                <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 transition-all duration-300 ${isOpen ? "bg-emerald-500/20 text-emerald-400 rotate-180" : "text-[var(--ink-secondary)] rotate-0"}`}>
                  <CaretDown
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </h3>
            {isOpen ? (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                className="px-6 pb-6 pt-1"
              >
                <p className="body-3 max-w-4xl text-[var(--ink-secondary)] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
