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
          lead="A 2-node University TCP testbed evaluated how multi-hop pipeline parallelism affects interactive latency and decode throughput on consumer hardware."
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIMENT_STATS.map((stat) => (
            <div
              key={stat.value}
              className="glass-card-glow rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 backdrop-blur-xl shadow-lg transition-all hover:border-emerald-500/30 hover:-translate-y-0.5"
            >
              <p className="heading-4 font-mono font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="caption-2 mt-2 text-[var(--ink-secondary)] leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Benchmark Charts */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-6 backdrop-blur-xl shadow-xl">
            <MermaidDiagram
              code={ttftDiagram}
              title="Large Context TTFT vs. Network Hops"
              figureLabel="Figure 4a"
              sourcePath="src/diagrams/experiment-ttft.mmd"
              caption="Average Time to First Token rises from roughly 2.9s at 1 hop to 11.8s at 9 hops."
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-6 backdrop-blur-xl shadow-xl">
            <MermaidDiagram
              code={tpsDiagram}
              title="Mean Decode Speed vs. Network Hops"
              figureLabel="Figure 4b"
              sourcePath="src/diagrams/experiment-tps.mmd"
              caption="Decode speed drops from roughly 20 tok/s at 1 hop below the 10 tok/s (100 ms/tok) interactive threshold."
            />
          </div>
        </div>

        {/* Key Finding Box */}
        <aside
          aria-label="Experiment key finding"
          className="mt-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/20 via-[var(--surface-card)] to-cyan-950/20 p-6 sm:p-7 backdrop-blur-xl shadow-xl"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-medium text-emerald-400 border border-emerald-500/20 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Key Experimental Finding
          </div>
          <p className="body-2 text-[var(--ink-primary)] leading-relaxed">
            {EXPERIMENT_KEY_FINDING}
          </p>
        </aside>
      </ScrollReveal>
    </Section>
  );
}
