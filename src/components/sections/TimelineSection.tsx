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
          context="Project schedule & roadmap"
          title="Development phases and milestones (Apr 2026 to May 2027)"
          lead="Proposal evaluation completed in September 2026. Active development is currently underway across the inference engine, passive storage layer, and system integration."
        />

        <ol className="divide-y divide-[var(--border-hairline)] rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-xl overflow-hidden">
          {TIMELINE_MILESTONES.map((milestone) => (
            <li
              key={milestone.step}
              className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between transition-colors hover:bg-white/[0.02]"
            >
              <div className="flex items-start gap-4">
                <span className="caption-3 mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 font-mono font-bold text-emerald-400">
                  {milestone.step}
                </span>
                <div>
                  <p className="caption-4 font-mono text-[var(--ink-tertiary)]">
                    {milestone.date}
                  </p>
                  <p className="title-3 font-semibold mt-0.5 text-[var(--ink-primary)]">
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
          className="mt-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/20 via-[var(--surface-card)] to-cyan-950/20 p-6 sm:p-7 backdrop-blur-xl shadow-xl"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-medium text-emerald-400 border border-emerald-500/20 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Project Roadmap Summary
          </div>
          <p className="body-2 text-[var(--ink-primary)] leading-relaxed">
            {PROJECT_CONCLUSION}
          </p>
        </aside>
      </ScrollReveal>
    </Section>
  );
}
