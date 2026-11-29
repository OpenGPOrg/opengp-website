import { MOTIVATION_PILLARS, PROBLEM_STATEMENT } from "@/data/motivation";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function MotivationSection() {
  return (
    <Section id="motivation">
      <ScrollReveal>
        <SectionHeader
          context="Background and motivation"
          title="Why volunteer consumer GPUs need a new inference architecture"
          lead="High GPU infrastructure costs restrict large model access outside well resourced institutions, while gaming GPUs and workstations sit idle. Pooling them introduces two coupled bottlenecks: tight VRAM limits and unpredictable node churn."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {MOTIVATION_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6"
            >
              <p className="caption-4 text-[var(--ink-tertiary)]">{pillar.category}</p>
              <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">{pillar.title}</h3>
              <ul className="mt-4 space-y-3">
                {pillar.points.map((point, index) => (
                  <li key={index} className="body-6 text-[var(--ink-secondary)]">
                    {point.lead ? (
                      <>
                        <span className="body-4 text-[var(--ink-primary)]">
                          {point.lead}:{" "}
                        </span>
                        {point.text}
                      </>
                    ) : (
                      point.text
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <aside
          aria-label="Problem statement"
          className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] p-6 md:p-8"
        >
          <p className="caption-3 font-mono text-[var(--accent-signal)]">
            Problem statement
          </p>
          <p className="title-1 mt-3 max-w-4xl text-[var(--ink-primary)]">
            {PROBLEM_STATEMENT}
          </p>
        </aside>
      </ScrollReveal>
    </Section>
  );
}
