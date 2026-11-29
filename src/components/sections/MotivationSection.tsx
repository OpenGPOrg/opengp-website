import { Lightning, Database, GitFork, UsersFour, Question } from "@phosphor-icons/react/dist/ssr";
import { MOTIVATION_PILLARS, PROBLEM_STATEMENT } from "@/data/motivation";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const PILLAR_ICONS = [
  <Lightning key="lightning" size={24} weight="duotone" className="text-amber-400" />,
  <Database key="database" size={24} weight="duotone" className="text-cyan-400" />,
  <GitFork key="fork" size={24} weight="duotone" className="text-emerald-400" />,
  <UsersFour key="users" size={24} weight="duotone" className="text-purple-400" />,
];

export function MotivationSection() {
  return (
    <Section id="motivation">
      <ScrollReveal>
        <SectionHeader
          context="Background and motivation"
          title="Why volunteer consumer GPUs need a new inference architecture"
          lead="High GPU infrastructure costs restrict large model access outside well-resourced institutions, while gaming GPUs and workstations sit idle. Pooling them introduces two coupled bottlenecks: tight VRAM limits and unpredictable node churn."
        />

        {/* 4 Feature Pillars inspired by DefenseStation cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {MOTIVATION_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="glass-card-glow group rounded-3xl p-6 sm:p-7 border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-4">
                {/* Circular metallic gradient icon container */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] shadow-inner transition-transform duration-300 group-hover:scale-110">
                  {PILLAR_ICONS[idx % PILLAR_ICONS.length]}
                </div>
                <div>
                  <p className="caption-4 font-mono uppercase tracking-wider text-[var(--ink-tertiary)]">
                    {pillar.category}
                  </p>
                  <h3 className="heading-6 mt-0.5 text-[var(--ink-primary)]">
                    {pillar.title}
                  </h3>
                </div>
              </div>

              <ul className="mt-5 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                {pillar.points.map((point, index) => (
                  <li key={index} className="body-6 text-[var(--ink-secondary)] leading-relaxed">
                    {point.lead ? (
                      <>
                        <span className="font-semibold text-[var(--ink-primary)]">
                          {point.lead}:{" "}
                        </span>
                        {point.text}
                      </>
                    ) : (
                      point.text
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Problem Statement Callout */}
        <aside
          aria-label="Problem statement"
          className="relative mt-10 overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/20 via-[var(--surface-card)] to-cyan-950/20 p-6 sm:p-8 backdrop-blur-xl shadow-xl"
        >
          {/* Subtle corner light */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/20 blur-2xl" />

          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Question size={22} weight="bold" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-medium text-emerald-400 border border-emerald-500/20 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Problem Statement
              </div>
              <p className="title-1 text-[var(--ink-primary)] font-medium leading-relaxed">
                &ldquo;{PROBLEM_STATEMENT}&rdquo;
              </p>
            </div>
          </div>
        </aside>
      </ScrollReveal>
    </Section>
  );
}
