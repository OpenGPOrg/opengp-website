import { DELIVERABLES, HYPOTHESES } from "@/data/objectives";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ObjectivesSection() {
  return (
    <Section id="objectives" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Objectives and hypotheses"
          title="Research goals and quantitative experimental design"
          lead="Domain: Distributed and decentralized systems for machine learning inference serving. Approach: Quantitative experimental validation against established baselines."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6">
            <p className="caption-4 text-[var(--ink-tertiary)]">Project objectives</p>
            <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">
              Four core deliverables
            </h3>
            <ol className="mt-4 space-y-4">
              {DELIVERABLES.map((item, index) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="caption-3 mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] font-mono text-[var(--ink-primary)]">
                    {index + 1}
                  </span>
                  <span className="body-6 text-[var(--ink-secondary)]">{item}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6">
            <p className="caption-4 text-[var(--ink-tertiary)]">Formal hypotheses</p>
            <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">
              Testable claims
            </h3>
            <ul className="mt-4 space-y-4">
              {HYPOTHESES.map((hyp) => (
                <li
                  key={hyp.code}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="caption-3 font-mono text-[var(--accent-signal)]">
                      {hyp.code}
                    </span>
                    <span className="title-4 text-[var(--ink-primary)]">
                      {hyp.title}
                    </span>
                  </div>
                  <p className="body-6 mt-1.5 text-[var(--ink-secondary)]">{hyp.claim}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </ScrollReveal>
    </Section>
  );
}
