import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SUPERVISOR, TEAM_MEMBERS } from "@/data/team";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TeamSection() {
  return (
    <Section id="team">
      <ScrollReveal>
        <SectionHeader
          context="Team OpenGP"
          title="Research team and project supervisor"
        />

        <div className="mb-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6">
          <p className="caption-4 text-[var(--ink-tertiary)]">{SUPERVISOR.role}</p>
          <p className="heading-6 mt-1 text-[var(--ink-primary)]">{SUPERVISOR.name}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-6"
            >
              <div>
                <p className="caption-4 text-[var(--ink-tertiary)]">{member.role}</p>
                <h3 className="heading-6 mt-1 text-[var(--ink-primary)]">
                  {member.name}
                </h3>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {member.linkedin ? (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="caption-3 interactive-surface inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                  </a>
                ) : null}

                {member.github ? (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="caption-3 interactive-surface inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                  </a>
                ) : null}

                {!member.linkedin && !member.github ? (
                  <span className="caption-5 text-[var(--ink-tertiary)]">
                    Profile links pending
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </Section>
  );
}
