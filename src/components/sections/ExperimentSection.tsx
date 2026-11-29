import { EXPERIMENT_KEY_FINDING, EXPERIMENT_STATS } from "@/data/experiment";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";

interface ExperimentSectionProps {
  readonly ttftDiagram: string;
  readonly tpsDiagram: string;
}

export function ExperimentSection({
  ttftDiagram,
  tpsDiagram,
}: ExperimentSectionProps) {
  return (
    <Section id="experiment">
      <ScrollReveal>
        <SectionHeader
          context="Preliminary experiment"
          title="Measuring network hop latency across consumer GPUs"
          lead="A 2 node University TCP testbed evaluated how multi hop pipeline parallelism affects interactive latency and decode throughput on consumer hardware."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIMENT_STATS.map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-5"
            >
              <p className="heading-5 font-mono text-[var(--ink-primary)]">
                {stat.value}
              </p>
              <p className="caption-2 mt-2 text-[var(--ink-secondary)]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MermaidDiagram
            code={ttftDiagram}
            title="Large Context TTFT vs. Network Hops"
            figureLabel="Figure 4a"
            sourcePath="src/diagrams/experiment-ttft.mmd"
            caption="Average Time to First Token rises from roughly 2.9s at 1 hop to 11.8s at 9 hops."
          />
          <MermaidDiagram
            code={tpsDiagram}
            title="Mean Decode Speed vs. Network Hops"
            figureLabel="Figure 4b"
            sourcePath="src/diagrams/experiment-tps.mmd"
            caption="Decode speed drops from roughly 20 tok/s at 1 hop below the 10 tok/s (100 ms/tok) interactive threshold."
          />
        </div>

        <aside
          aria-label="Experiment key finding"
          className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] p-6"
        >
          <p className="caption-3 font-mono text-[var(--accent-signal)]">Key finding</p>
          <p className="body-2 mt-2 max-w-4xl text-[var(--ink-primary)]">
            {EXPERIMENT_KEY_FINDING}
          </p>
        </aside>
      </ScrollReveal>
    </Section>
  );
}
