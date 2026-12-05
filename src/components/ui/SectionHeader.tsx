interface SectionHeaderProps {
  readonly title: string;
  readonly lead?: string;
  readonly context?: string;
}

export function SectionHeader({ title, lead, context }: SectionHeaderProps) {
  return (
    <header className="mb-12 max-w-3xl space-y-3.5">
      {context ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="caption-3 font-mono font-medium tracking-wide text-emerald-400 uppercase">
            {context}
          </span>
        </div>
      ) : null}
      <h2 className="heading-3 tracking-tight text-[var(--ink-primary)]">{title}</h2>
      {lead ? <p className="body-3 text-[var(--ink-secondary)] leading-relaxed">{lead}</p> : null}
    </header>
  );
}
