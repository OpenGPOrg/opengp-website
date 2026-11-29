"use client";

import { useState } from "react";
import { ARCHITECTURE_VIEWS } from "@/data/architecture";
import type { DiagramId } from "@/lib/diagrams";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";

interface ArchitectureSectionProps {
  readonly diagrams: Record<DiagramId, string>;
}

export function ArchitectureSection({ diagrams }: ArchitectureSectionProps) {
  const [selectedId, setSelectedId] = useState<DiagramId>("active-passive-recovery");
  const activeView =
    ARCHITECTURE_VIEWS.find((view) => view.id === selectedId) ?? ARCHITECTURE_VIEWS[0];

  return (
    <Section id="architecture" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Proposed methodology"
          title="System architecture and core mechanisms"
          lead="OpenGP separates GPU pipeline execution from erasure coded checkpoint storage and keeps per node VRAM bounded via query aware Key Value cache streaming."
        />

        <div
          role="tablist"
          aria-label="Architecture diagrams"
          className="mb-8 inline-flex flex-wrap gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-1"
        >
          {ARCHITECTURE_VIEWS.map((view) => {
            const isSelected = view.id === activeView.id;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`arch-panel-${view.id}`}
                onClick={() => setSelectedId(view.id)}
                className={`button-sm interactive-surface rounded-lg px-3 py-2 ${
                  isSelected
                    ? "bg-[var(--ink-primary)] text-white"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {view.label}
              </button>
            );
          })}
        </div>

        <div
          id={`arch-panel-${activeView.id}`}
          role="tabpanel"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <MermaidDiagram
              code={diagrams[activeView.id]}
              title={activeView.title}
              figureLabel={activeView.figureLabel}
              sourcePath={`src/diagrams/${activeView.id}.mmd`}
              caption={activeView.caption}
            />
          </div>

          <aside className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6 lg:col-span-4">
            <div>
              <p className="caption-3 font-mono text-[var(--accent-signal)]">
                {activeView.figureLabel}
              </p>
              <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">
                {activeView.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {activeView.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="body-6 flex items-start gap-2.5 text-[var(--ink-secondary)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="caption-4 mt-6 border-t border-[var(--border-hairline)] pt-4 font-mono text-[var(--ink-tertiary)]">
              Editable Mermaid source stored in src/diagrams/{activeView.id}.mmd
            </p>
          </aside>
        </div>
      </ScrollReveal>
    </Section>
  );
}
