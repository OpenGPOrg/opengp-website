import { ArrowUpRight, GithubLogo, LinkedinLogo, GraduationCap } from "@phosphor-icons/react/dist/ssr";
import { SUPERVISOR, TEAM_MEMBERS } from "@/data/team";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TeamSection() {
  return (
    <Section id="team">
      <ScrollReveal>
        <SectionHeader
          context="Engineering Team & Leadership"
          title="Distributed Systems & ML Research Group"
          lead="Building the next-generation decentralized infrastructure for LLM inference at scale."
        />

        {/* Supervisor Card */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-r from-emerald-950/20 via-[var(--surface-card)] to-cyan-950/20 p-6 sm:p-7 backdrop-blur-xl shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <GraduationCap size={26} weight="duotone" />
              </div>
              <div>
                <p className="caption-4 font-mono uppercase tracking-wider text-emerald-400">
                  {SUPERVISOR.role}
                </p>
                <h3 className="heading-5 mt-0.5 text-[var(--ink-primary)]">
                  {SUPERVISOR.name}
                </h3>
              </div>
            </div>
            <div className="text-xs font-mono text-[var(--ink-tertiary)]">
              Department of Computer Engineering • Faculty of Engineering
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => {
            const initials = member.name
              .split(" ")
              .map((n) => n[0])
              .join("");
            return (
              <article
                key={member.name}
                className="glass-card-glow group flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-emerald-500/40 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-sm font-mono font-bold text-emerald-300 shadow-inner group-hover:scale-105 transition-transform">
                      {initials}
                    </div>
                    <div>
                      <p className="caption-4 font-mono text-[var(--ink-tertiary)]">
                        {member.role}
                      </p>
                      <h3 className="heading-6 text-[var(--ink-primary)] font-semibold mt-0.5">
                        {member.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4">
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="caption-3 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[var(--ink-secondary)] transition-all hover:bg-white/10 hover:text-[var(--ink-primary)] hover:border-white/20"
                    >
                      <LinkedinLogo size={14} weight="fill" className="text-cyan-400" />
                      <span>LinkedIn</span>
                      <ArrowUpRight size={11} weight="bold" />
                    </a>
                  ) : null}

                  {member.github ? (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on GitHub`}
                      className="caption-3 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[var(--ink-secondary)] transition-all hover:bg-white/10 hover:text-[var(--ink-primary)] hover:border-white/20"
                    >
                      <GithubLogo size={14} weight="fill" />
                      <span>GitHub</span>
                      <ArrowUpRight size={11} weight="bold" />
                    </a>
                  ) : null}

                  {!member.linkedin && !member.github ? (
                    <span className="caption-5 text-[var(--ink-tertiary)] italic py-1">
                      Engineering Contributor
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </ScrollReveal>
    </Section>
  );
}
