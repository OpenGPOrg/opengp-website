interface SectionHeaderProps {
  readonly title: string;
  readonly lead?: string;
  readonly context?: string;
}

export function SectionHeader({ title, lead, context }: SectionHeaderProps) {
  return (
    <header className="mb-12 max-w-[680px] space-y-3">
      {context ? (
        <p className="caption-1 font-mono text-[var(--accent-signal)]">{context}</p>
      ) : null}
      <h2 className="heading-3 text-[var(--ink-primary)]">{title}</h2>
      {lead ? <p className="body-3 text-[var(--ink-secondary)]">{lead}</p> : null}
    </header>
  );
}
