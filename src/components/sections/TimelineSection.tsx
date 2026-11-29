import { PROJECT_CONCLUSION, TIMELINE_MILESTONES } from "@/data/timeline";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MilestoneBadge } from "@/components/ui/StatusBadge";

export function TimelineSection() {
  return (
    <Section id="timeline">
      <ScrollReveal>
        <SectionHeader
          context="Project schedule"
          title="Development phases and milestones (Apr 2026 to May 2027)"
          lead="Proposal evaluation completed in September 2026. Active development is currently underway across the inference engine, passive storage layer, and system integration."
        />

        <ol className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)]">
          {TIMELINE_MILESTONES.map((milestone) => (
            <li
              key={milestone.step}
              className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <span className="caption-3 mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] font-mono text-[var(--ink-primary)]">
                  {milestone.step}
                </span>
                <div>
                  <p className="caption-4 font-mono text-[var(--ink-tertiary)]">
                    {milestone.date}
                  </p>
                  <p className="title-3 mt-1 text-[var(--ink-primary)]">
                    {milestone.title}
                  </p>
                </div>
              </div>
              <div className="sm:shrink-0">
                <MilestoneBadge status={milestone.status} />
              </div>
            </li>
          ))}
        </ol>

        <aside
          aria-label="Project conclusion"
          className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6"
        >
          <p className="caption-3 font-mono text-[var(--accent-signal)]">Summary</p>
          <p className="body-2 mt-2 max-w-4xl text-[var(--ink-primary)]">
            {PROJECT_CONCLUSION}
          </p>
        </aside>
      </ScrollReveal>
    </Section>
  );
}
