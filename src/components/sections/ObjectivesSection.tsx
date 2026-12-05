import { DELIVERABLES, HYPOTHESES } from "@/data/objectives";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ObjectivesSection() {
  return (
    <Section id="objectives" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Objectives and hypotheses"
          title="Research goals and quantitative experimental design"
          lead="Domain: Distributed and decentralized systems for machine learning inference serving. Approach: Quantitative experimental validation against established baselines."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Deliverables Card */}
          <article className="glass-card-glow rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-emerald-500/30">
            <p className="caption-4 font-mono uppercase tracking-wider text-[var(--ink-tertiary)]">
              Project objectives
            </p>
            <h3 className="heading-5 mt-2 text-[var(--ink-primary)]">
              Four core deliverables
            </h3>
            <ol className="mt-6 space-y-4">
              {DELIVERABLES.map((item, index) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="caption-3 mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 font-mono font-bold text-emerald-400">
                    0{index + 1}
                  </span>
                  <span className="body-6 text-[var(--ink-secondary)] leading-relaxed pt-0.5">{item}</span>
                </li>
              ))}
            </ol>
          </article>

          {/* Formal Hypotheses Card */}
          <article className="glass-card-glow rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-emerald-500/30">
            <p className="caption-4 font-mono uppercase tracking-wider text-[var(--ink-tertiary)]">
              Formal hypotheses
            </p>
            <h3 className="heading-5 mt-2 text-[var(--ink-primary)]">
              Testable claims
            </h3>
            <ul className="mt-6 space-y-4">
              {HYPOTHESES.map((hyp) => (
                <li
                  key={hyp.code}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70 p-4 sm:p-5 transition-all hover:border-white/20"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="caption-3 inline-flex items-center rounded-md bg-emerald-500/15 border border-emerald-500/25 px-2 py-0.5 font-mono font-semibold text-emerald-400">
                      {hyp.code}
                    </span>
                    <span className="title-4 font-semibold text-[var(--ink-primary)]">
                      {hyp.title}
                    </span>
                  </div>
                  <p className="body-6 mt-2 text-[var(--ink-secondary)] leading-relaxed">{hyp.claim}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </ScrollReveal>
    </Section>
  );
}
