"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle, Cpu, HardDrives } from "@phosphor-icons/react";
import { PROGRESS_MODULES, type ProgressModuleId } from "@/data/progress";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { InferenceBenchmarks } from "@/components/sections/InferenceBenchmarks";
import type { BenchmarkSuiteData } from "@/lib/benchmarks";

interface ProgressTabsProps {
  readonly inferenceDiagram: string;
  readonly passiveDiagram: string;
  readonly benchmarkSuites: readonly BenchmarkSuiteData[];
}

export function ProgressTabs({
  inferenceDiagram,
  passiveDiagram,
  benchmarkSuites,
}: ProgressTabsProps) {
  const [activeId, setActiveId] = useState<ProgressModuleId>("inference-system");
  const activeModule =
    PROGRESS_MODULES.find((mod) => mod.id === activeId) ?? PROGRESS_MODULES[0];

  if (!activeModule) {
    return null;
  }

  const activeDiagram =
    activeModule.id === "inference-system" ? inferenceDiagram : passiveDiagram;

  return (
    <div className="space-y-8">
      {/* Modern Console Tab Selector */}
      <div
        role="tablist"
        aria-label="Implemented subsystems"
        className="inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1.5 backdrop-blur-xl shadow-lg"
      >
        {PROGRESS_MODULES.map((mod) => {
          const selected = mod.id === activeModule.id;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`progress-panel-${mod.id}`}
              onClick={() => setActiveId(mod.id)}
              className={`inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                selected
                  ? "bg-emerald-500 text-emerald-950 shadow-md shadow-emerald-500/20"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/[0.04]"
              }`}
            >
              {mod.id === "inference-system" ? (
                <Cpu size={18} weight={selected ? "fill" : "regular"} aria-hidden="true" />
              ) : (
                <HardDrives size={18} weight={selected ? "fill" : "regular"} aria-hidden="true" />
              )}
              <span>{mod.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div id={`progress-panel-${activeModule.id}`} role="tabpanel" className="space-y-8">
        {/* Module Overview Card */}
        <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all hover:border-emerald-500/30">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="caption-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400 font-semibold">
                  <CheckCircle size={14} weight="fill" aria-hidden="true" />
                  {activeModule.statusLabel}
                </span>
                <span className="caption-4 font-mono text-[var(--ink-tertiary)] rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1">
                  {activeModule.stack}
                </span>
              </div>
              <h3 className="heading-4 text-[var(--ink-primary)]">
                {activeModule.repoName}
              </h3>
              <p className="body-3 text-[var(--ink-secondary)] leading-relaxed">
                {activeModule.summary}
              </p>
            </div>

            {activeModule.repoUrl ? (
              <a
                href={activeModule.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-300 transition-all duration-200 shadow-sm"
              >
                <span>View repository</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeModule.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70 p-5 transition-all hover:border-white/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <h4 className="title-4 font-semibold text-[var(--ink-primary)]">{item.title}</h4>
                </div>
                <p className="body-6 text-[var(--ink-secondary)] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Inference Backend Benchmarks */}
        {activeModule.id === "inference-system" ? (
          <InferenceBenchmarks suites={benchmarkSuites} />
        ) : null}

        {/* Subsystem Pipeline Diagram */}
        <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-6 backdrop-blur-xl shadow-xl">
          <MermaidDiagram
            code={activeDiagram}
            title={activeModule.tabLabel}
            figureLabel="Implementation Pipeline"
            sourcePath={`src/diagrams/${activeModule.diagramId}.mmd`}
            caption={activeModule.diagramCaption}
          />
        </div>

        {/* Code Snippet Box */}
        <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] shadow-xl">
          <CodeBlock
            title={activeModule.codeTitle}
            language={activeModule.codeLanguage}
            code={activeModule.codeSnippet}
          />
        </div>
      </div>
    </div>
  );
}
