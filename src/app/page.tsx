import { getAllDiagrams } from "@/lib/diagrams";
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
  const diagrams = await getAllDiagrams();

  return (
    <>
      <HeroSection overviewDiagram={diagrams["system-overview"]} />
      <MotivationSection />
      <TaglineReveal text="Pool idle consumer GPUs for batch LLM inference without out of memory crashes or lost progress when volunteer peers disconnect." />
      <ProgressSection diagrams={diagrams} />
      <ArchitectureSection diagrams={diagrams} />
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
