"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle, Cpu, HardDrives } from "@phosphor-icons/react";
import { PROGRESS_MODULES, type ProgressModuleId } from "@/data/progress";
import type { DiagramId } from "@/lib/diagrams";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";
import { CodeBlock } from "@/components/ui/CodeBlock";

interface ProgressSectionProps {
  readonly diagrams: Record<DiagramId, string>;
}

export function ProgressSection({ diagrams }: ProgressSectionProps) {
  const [activeId, setActiveId] = useState<ProgressModuleId>("inference-system");
  const activeModule =
    PROGRESS_MODULES.find((mod) => mod.id === activeId) ?? PROGRESS_MODULES[0];

  if (!activeModule) {
    return null;
  }

  return (
    <Section id="progress">
      <ScrollReveal>
        <SectionHeader
          context="Current engineering progress"
          title="Two core subsystems implemented and verified"
          lead="Beyond the initial proposal, both foundational layers of OpenGP are built and running: the C++17 multi backend inference engine and the Python gRPC passive storage overlay."
        />

        <div
          role="tablist"
          aria-label="Implemented subsystems"
          className="mb-8 inline-flex flex-wrap gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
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
                className={`button-sm interactive-surface inline-flex items-center gap-2 rounded-lg px-3 py-2 ${
                  selected
                    ? "bg-[var(--ink-primary)] text-white"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {mod.id === "inference-system" ? (
                  <Cpu size={16} weight="regular" aria-hidden="true" />
                ) : (
                  <HardDrives size={16} weight="regular" aria-hidden="true" />
                )}
                <span>{mod.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`progress-panel-${activeModule.id}`}
          role="tabpanel"
          className="space-y-8"
        >
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
              <div className="max-w-2xl space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="caption-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--status-pass-border)] bg-[var(--status-pass-bg)] px-2 py-0.5 text-[var(--status-pass-fg)]">
                    <CheckCircle size={14} weight="fill" aria-hidden="true" />
                    {activeModule.statusLabel}
                  </span>
                  <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                    {activeModule.stack}
                  </span>
                </div>
                <h3 className="heading-5 text-[var(--ink-primary)]">
                  {activeModule.repoName}
                </h3>
                <p className="body-3 text-[var(--ink-secondary)]">
                  {activeModule.summary}
                </p>
              </div>

              {activeModule.repoUrl ? (
                <a
                  href={activeModule.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-sm interactive-surface inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <span>View repository</span>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activeModule.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4"
                >
                  <h4 className="title-4 text-[var(--ink-primary)]">{item.title}</h4>
                  <p className="body-6 mt-2 text-[var(--ink-secondary)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <MermaidDiagram
            code={diagrams[activeModule.diagramId]}
            title={activeModule.tabLabel}
            figureLabel="Implementation"
            sourcePath={`src/diagrams/${activeModule.diagramId}.mmd`}
            caption={activeModule.diagramCaption}
          />

          <CodeBlock
            title={activeModule.codeTitle}
            language={activeModule.codeLanguage}
            code={activeModule.codeSnippet}
          />
        </div>
      </ScrollReveal>
    </Section>
  );
}
