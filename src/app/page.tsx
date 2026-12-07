import { cacheLife } from "next/cache";
import { getAllDiagrams } from "@/lib/diagrams";
import { getAllBenchmarkSuites } from "@/lib/benchmarks";
import { HeroSection } from "@/components/sections/HeroSection";
import { MotivationSection } from "@/components/sections/MotivationSection";
import { TaglineReveal } from "@/components/ui/TaglineReveal";
import { ProgressSection } from "@/components/sections/ProgressSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { RelatedWorkSection } from "@/components/sections/RelatedWorkSection";
import { ObjectivesSection } from "@/components/sections/ObjectivesSection";
import { ExperimentSection } from "@/components/sections/ExperimentSection";
import { EvaluationSection } from "@/components/sections/EvaluationSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ReferencesSection } from "@/components/sections/ReferencesSection";

export default async function HomePage() {
  "use cache";
  cacheLife("max");
  const [diagrams, benchmarkSuites] = await Promise.all([
    getAllDiagrams(),
    getAllBenchmarkSuites(),
  ]);

  return (
    <>
      <HeroSection overviewDiagram={diagrams["system-overview"]} />
      <MotivationSection />
      <TaglineReveal text="Pool idle consumer GPUs for batch LLM inference without out of memory crashes or lost progress when volunteer peers disconnect." />
      <ProgressSection
        inferenceDiagram={diagrams["inference-engine-pipeline"]}
        passiveDiagram={diagrams["passive-dht-storage"]}
        benchmarkSuites={benchmarkSuites}
      />
      <ArchitectureSection
        systemOverview={diagrams["system-overview"]}
        activePassiveRecovery={diagrams["active-passive-recovery"]}
        kvCacheStreaming={diagrams["kv-cache-streaming"]}
      />
      <RelatedWorkSection />
      <ObjectivesSection />
      <ExperimentSection
        ttftDiagram={diagrams["experiment-ttft"]}
        tpsDiagram={diagrams["experiment-tps"]}
      />
      <EvaluationSection />
      <TimelineSection />
      <FaqSection />
      <TeamSection />
      <ReferencesSection />
    </>
  );
}
