import { REFERENCES } from "@/data/references";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ReferencesSection() {
  return (
    <Section id="references" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Bibliography"
          title="Academic references"
          lead="Core literature on volunteer computing, distributed LLM serving, memory offloading, erasure coding, and attention kernels."
        />

        <ol className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)]">
          {REFERENCES.map((ref) => (
            <li
              key={ref.id}
              className="flex items-start gap-4 px-5 py-3.5"
            >
              <span className="caption-4 mt-0.5 w-7 shrink-0 font-mono text-[var(--ink-tertiary)]">
                [{ref.id}]
              </span>
              <p className="body-6 text-[var(--ink-secondary)]">
                {ref.authors}, &ldquo;
                <span className="text-[var(--ink-primary)]">{ref.title}</span>,&rdquo;{" "}
                {ref.venue}, {ref.year}.
              </p>
            </li>
          ))}
        </ol>
      </ScrollReveal>
    </Section>
  );
}
