import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProgressTabs } from "@/components/sections/ProgressTabs";
import type { BenchmarkSuiteData } from "@/lib/benchmarks";

interface ProgressSectionProps {
  readonly inferenceDiagram: string;
  readonly passiveDiagram: string;
  readonly benchmarkSuites: readonly BenchmarkSuiteData[];
}

export function ProgressSection({
  inferenceDiagram,
  passiveDiagram,
  benchmarkSuites,
}: ProgressSectionProps) {
  return (
    <Section id="progress">
      <ScrollReveal>
        <SectionHeader
          context="Current engineering progress"
          title="Two core subsystems implemented and benchmarked"
          lead="Beyond the initial proposal, both foundational layers of OpenGP are built and verified: the C++17 multi backend inference engine benchmarked across CUDA and CPU models, and the Python gRPC passive storage overlay."
        />
        <ProgressTabs
          inferenceDiagram={inferenceDiagram}
          passiveDiagram={passiveDiagram}
          benchmarkSuites={benchmarkSuites}
        />
      </ScrollReveal>
    </Section>
  );
}
