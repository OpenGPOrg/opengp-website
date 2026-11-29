import { FAQ_ITEMS } from "@/data/faq";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Accordion } from "@/components/ui/Accordion";

export function FaqSection() {
  return (
    <Section id="faq" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Technical FAQ"
          title="Key architectural trade offs and implementation details"
          lead="Direct answers to common questions about batch execution, erasure coding overhead, memory limits, and hardware support."
        />
        <Accordion items={FAQ_ITEMS} />
      </ScrollReveal>
    </Section>
  );
}
