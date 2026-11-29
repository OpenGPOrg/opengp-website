import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArchitectureTabs } from "@/components/sections/ArchitectureTabs";

interface ArchitectureSectionProps {
  readonly systemOverview: string;
  readonly activePassiveRecovery: string;
  readonly kvCacheStreaming: string;
}

export function ArchitectureSection({
  systemOverview,
  activePassiveRecovery,
  kvCacheStreaming,
}: ArchitectureSectionProps) {
  return (
    <Section id="architecture" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Proposed methodology"
          title="System architecture and core mechanisms"
          lead="OpenGP separates GPU pipeline execution from erasure coded checkpoint storage and keeps per node VRAM bounded via query aware Key Value cache streaming."
        />
        <ArchitectureTabs
          diagrams={{
            "system-overview": systemOverview,
            "active-passive-recovery": activePassiveRecovery,
            "kv-cache-streaming": kvCacheStreaming,
          }}
        />
      </ScrollReveal>
    </Section>
  );
}
