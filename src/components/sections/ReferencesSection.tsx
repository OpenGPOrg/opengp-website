import { REFERENCES } from "@/data/references";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ReferencesSection() {
  return (
    <Section id="references" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Bibliography & Prior Research"
          title="Academic references"
          lead="Core literature on volunteer computing, distributed LLM serving, memory offloading, erasure coding, and attention kernels."
        />

        <ol className="divide-y divide-[var(--border-hairline)] rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-xl overflow-hidden">
          {REFERENCES.map((ref) => (
            <li
              key={ref.id}
              className="flex items-start gap-4 px-6 py-4 transition-colors hover:bg-white/[0.02]"
            >
              <span className="caption-4 mt-0.5 w-8 shrink-0 font-mono font-semibold text-emerald-400">
                [{ref.id}]
              </span>
              <p className="body-6 text-[var(--ink-secondary)] leading-relaxed">
                {ref.authors}, &ldquo;
                <span className="font-medium text-[var(--ink-primary)]">{ref.title}</span>,&rdquo;{" "}
                <span className="italic">{ref.venue}</span>, {ref.year}.
              </p>
            </li>
          ))}
        </ol>
      </ScrollReveal>
    </Section>
  );
}
