"use client";

import { useState } from "react";
import { ARCHITECTURE_VIEWS } from "@/data/architecture";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";

type ArchitectureDiagramId =
  | "system-overview"
  | "active-passive-recovery"
  | "kv-cache-streaming";

interface ArchitectureTabsProps {
  readonly diagrams: Record<ArchitectureDiagramId, string>;
}

export function ArchitectureTabs({ diagrams }: ArchitectureTabsProps) {
  const [selectedId, setSelectedId] = useState<ArchitectureDiagramId>(
    "active-passive-recovery"
  );
  const activeView =
    ARCHITECTURE_VIEWS.find((view) => view.id === selectedId) ?? ARCHITECTURE_VIEWS[0];

  if (!activeView) {
    return null;
  }

  const activeDiagram = diagrams[activeView.id as ArchitectureDiagramId];

  return (
    <div className="space-y-8">
      {/* Tab Selectors */}
      <div
        role="tablist"
        aria-label="Architecture diagrams"
        className="inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1.5 backdrop-blur-xl shadow-lg"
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
              onClick={() => setSelectedId(view.id as ArchitectureDiagramId)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-emerald-500 text-emerald-950 shadow-md shadow-emerald-500/20"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/[0.04]"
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
        <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-6 backdrop-blur-xl shadow-xl lg:col-span-8">
          <MermaidDiagram
            code={activeDiagram}
            title={activeView.title}
            figureLabel={activeView.figureLabel}
            sourcePath={`src/diagrams/${activeView.id}.mmd`}
            caption={activeView.caption}
          />
        </div>

        <aside className="glass-card-glow flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 backdrop-blur-xl shadow-xl lg:col-span-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {activeView.figureLabel}
            </div>
            <h3 className="heading-5 mt-3 text-[var(--ink-primary)]">
              {activeView.title}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {activeView.keyPoints.map((point) => (
                <li
                  key={point}
                  className="body-6 flex items-start gap-3 text-[var(--ink-secondary)] leading-relaxed"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="caption-4 mt-8 border-t border-[var(--border-hairline)] pt-4 font-mono text-[var(--ink-tertiary)]">
            Source: src/diagrams/{activeView.id}.mmd
          </p>
        </aside>
      </div>
    </div>
  );
}
