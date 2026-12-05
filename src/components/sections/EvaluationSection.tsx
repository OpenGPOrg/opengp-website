import { CheckCircle, XCircle } from "@phosphor-icons/react/dist/ssr";
import { EVALUATION_ROWS, IN_SCOPE_ITEMS, OUT_OF_SCOPE_ITEMS } from "@/data/evaluation";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function EvaluationSection() {
  return (
    <Section id="evaluation" surface="subtle">
      <ScrollReveal>
        <SectionHeader
          context="Scope and evaluation plan"
          title="Project boundaries and baseline benchmarks"
          lead="OpenGP targets high-throughput, fault-tolerant batch inference and evaluates each hypothesis against established distributed serving baselines."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* In Scope Card */}
          <article className="glass-card-glow rounded-3xl border border-emerald-500/20 bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-emerald-500/40">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-medium text-emerald-400 border border-emerald-500/20 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              In Scope
            </div>
            <h3 className="heading-5 mt-2 text-[var(--ink-primary)]">
              Core capabilities
            </h3>
            <ul className="mt-5 space-y-3.5 border-t border-[var(--border-hairline)] pt-4">
              {IN_SCOPE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="body-6 flex items-start gap-3 text-[var(--ink-secondary)] leading-relaxed"
                >
                  <CheckCircle
                    size={20}
                    weight="fill"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-emerald-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Out of Scope Card */}
          <article className="glass-card-glow rounded-3xl border border-rose-500/20 bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-rose-500/40">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-3 py-0.5 text-xs font-mono font-medium text-rose-400 border border-rose-500/20 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              Out of Scope
            </div>
            <h3 className="heading-5 mt-2 text-[var(--ink-primary)]">
              Explicit exclusions
            </h3>
            <ul className="mt-5 space-y-3.5 border-t border-[var(--border-hairline)] pt-4">
              {OUT_OF_SCOPE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="body-6 flex items-start gap-3 text-[var(--ink-secondary)] leading-relaxed"
                >
                  <XCircle
                    size={20}
                    weight="fill"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-rose-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Evaluation Benchmarks Table */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-2xl">
          <div className="border-b border-[var(--border-hairline)] p-5">
            <h3 className="title-2 font-semibold text-[var(--ink-primary)]">
              Experimental Evaluation Metrics & Baselines
            </h3>
            <p className="caption-2 text-[var(--ink-secondary)] mt-1">
              Rigorous benchmarking of throughput, latency, and recovery against Petals and vLLM.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70">
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Hypothesis
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Independent variable
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Dependent variable
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Baseline systems
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {EVALUATION_ROWS.map((row) => (
                  <tr key={row.hypothesis} className="transition-colors hover:bg-white/[0.02]">
                    <th scope="row" className="caption-3 font-mono text-emerald-400 px-5 py-4 font-bold">
                      {row.hypothesis}
                    </th>
                    <td className="body-6 text-[var(--ink-secondary)] px-5 py-4">
                      {row.independentVariable}
                    </td>
                    <td className="body-6 text-[var(--ink-secondary)] px-5 py-4">
                      {row.dependentVariable}
                    </td>
                    <td className="caption-4 font-mono text-[var(--ink-primary)] px-5 py-4">
                      <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1">
                        {row.baselines}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
