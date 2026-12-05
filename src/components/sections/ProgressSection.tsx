import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProgressTabs } from "@/components/sections/ProgressTabs";

interface ProgressSectionProps {
  readonly inferenceDiagram: string;
  readonly passiveDiagram: string;
}

export function ProgressSection({
  inferenceDiagram,
  passiveDiagram,
}: ProgressSectionProps) {
  return (
    <Section id="progress">
      <ScrollReveal>
        <SectionHeader
          context="Current engineering progress"
          title="Two core subsystems implemented and benchmarked"
          lead="Beyond the initial proposal, both foundational layers of OpenGP are built and verified: the C++17 multi backend inference engine with CUDA and CPU backend benchmarks, and the Python gRPC passive storage overlay."
        />
        <ProgressTabs
          inferenceDiagram={inferenceDiagram}
          passiveDiagram={passiveDiagram}
        />
      </ScrollReveal>
    </Section>
  );
}
