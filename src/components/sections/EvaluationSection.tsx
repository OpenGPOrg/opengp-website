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
          lead="OpenGP targets high throughput, fault tolerant batch inference and evaluates each hypothesis against established distributed serving baselines."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6">
            <p className="caption-3 text-[var(--status-pass-fg)]">In scope</p>
            <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">
              Core capabilities
            </h3>
            <ul className="mt-4 space-y-3">
              {IN_SCOPE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="body-6 flex items-start gap-2.5 text-[var(--ink-secondary)]"
                >
                  <CheckCircle
                    size={18}
                    weight="fill"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--status-pass-fg)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6">
            <p className="caption-3 text-[var(--status-fail-fg)]">Out of scope</p>
            <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">
              Explicit exclusions
            </h3>
            <ul className="mt-4 space-y-3">
              {OUT_OF_SCOPE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="body-6 flex items-start gap-2.5 text-[var(--ink-secondary)]"
                >
                  <XCircle
                    size={18}
                    weight="fill"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--status-fail-fg)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                  <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                    Hypothesis
                  </th>
                  <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                    Independent variable
                  </th>
                  <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                    Dependent variable
                  </th>
                  <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                    Baseline systems
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {EVALUATION_ROWS.map((row) => (
                  <tr key={row.hypothesis}>
                    <th scope="row" className="body-4 px-4 py-3 text-[var(--ink-primary)]">
                      {row.hypothesis}
                    </th>
                    <td className="body-6 px-4 py-3 text-[var(--ink-secondary)]">
                      {row.independentVariable}
                    </td>
                    <td className="body-6 px-4 py-3 text-[var(--ink-secondary)]">
                      {row.dependentVariable}
                    </td>
                    <td className="body-6 px-4 py-3 font-mono text-[var(--ink-primary)]">
                      {row.baselines}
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
