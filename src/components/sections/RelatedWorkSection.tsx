import { COMPARISON_ROWS, LITERATURE_THEMES } from "@/data/related-work";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SupportBadge } from "@/components/ui/StatusBadge";

export function RelatedWorkSection() {
  return (
    <Section id="related-work">
      <ScrollReveal>
        <SectionHeader
          context="Literature review and research gap"
          title="Existing distributed LLM systems leave a clear gap"
          lead="Prior work addresses scheduling, memory offloading, or interactive fault tolerance in isolation, but none combines consumer GPU support, batch execution, bounded VRAM, and decentralized in-flight recovery."
        />

        {/* Literature Themes */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {LITERATURE_THEMES.map((theme) => (
            <article
              key={theme.id}
              className="glass-card-glow rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 backdrop-blur-xl shadow-lg transition-all duration-300 hover:border-emerald-500/30 hover:-translate-y-1"
            >
              <p className="caption-4 font-mono uppercase tracking-wider text-[var(--ink-tertiary)]">
                {theme.category}
              </p>
              <h3 className="heading-6 mt-2 text-[var(--ink-primary)]">{theme.title}</h3>
              <ul className="mt-5 space-y-3.5 border-t border-[var(--border-hairline)] pt-4">
                {theme.items.map((item) => (
                  <li key={item.system} className="body-6 text-[var(--ink-secondary)] leading-relaxed">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {item.system}:{" "}
                    </span>
                    {item.summary}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-2xl">
          <div className="border-b border-[var(--border-hairline)] p-5">
            <h3 className="title-2 font-semibold text-[var(--ink-primary)]">
              Feature Matrix: OpenGP vs Prior State of the Art
            </h3>
            <p className="caption-2 text-[var(--ink-secondary)] mt-1">
              Comparative analysis across distributed architectures and volunteer computing constraints.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70">
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    System
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Consumer devices
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Distributed
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    In flight fault tolerance
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Low VRAM pressure
                  </th>
                  <th scope="col" className="caption-3 px-5 py-3.5 font-semibold text-[var(--ink-primary)]">
                    Batch workload
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.system}
                    className={
                      row.highlighted
                        ? "bg-emerald-500/10 border-y border-emerald-500/30"
                        : "transition-colors hover:bg-white/[0.02]"
                    }
                  >
                    <th
                      scope="row"
                      className={`px-5 py-4 ${
                        row.highlighted
                          ? "body-4 text-emerald-400 font-bold"
                          : "body-5 text-[var(--ink-primary)]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {row.highlighted && (
                          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                        )}
                        <span>{row.system}</span>
                        {row.highlighted && (
                          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-mono text-emerald-300 border border-emerald-500/30">
                            Ours
                          </span>
                        )}
                      </div>
                    </th>
                    <td className="px-5 py-4">
                      <SupportBadge level={row.consumerDevices} />
                    </td>
                    <td className="px-5 py-4">
                      <SupportBadge level={row.distributed} />
                    </td>
                    <td className="px-5 py-4">
                      <SupportBadge level={row.faultTolerance} />
                    </td>
                    <td className="px-5 py-4">
                      <SupportBadge level={row.lowVramPressure} />
                    </td>
                    <td className="px-5 py-4">
                      <SupportBadge level={row.batchWorkload} />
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
