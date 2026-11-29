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
    <div className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="interactive-surface flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[var(--surface-subtle)]"
              >
                <span className="title-3 text-[var(--ink-primary)]">{item.question}</span>
                <CaretDown
                  size={18}
                  weight="regular"
                  aria-hidden="true"
                  className={`shrink-0 text-[var(--ink-secondary)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
            </h3>
            {isOpen ? (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                className="px-6 pb-5 pt-1"
              >
                <p className="body-3 max-w-[680px] text-[var(--ink-secondary)]">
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
