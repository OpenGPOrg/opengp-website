import { NAV_ITEMS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-[var(--accent-signal)]"
                aria-hidden="true"
              />
              <span className="title-3 text-[var(--ink-primary)]">OpenGP</span>
            </div>
            <p className="body-6 text-[var(--ink-secondary)]">
              Peer to peer volunteer computing system for fault tolerant, memory bounded
              distributed LLM batch inference. Supervised by Dr. Adeesha Wijayasiri.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="caption-1 interactive-surface text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#references"
              className="caption-1 interactive-surface text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              References
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
          <p className="caption-4 text-[var(--ink-tertiary)]">
            Team OpenGP academic research showcase (2026 to 2027).
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/OpenGPOrg/Inference-System"
              target="_blank"
              rel="noopener noreferrer"
              className="caption-4 interactive-surface text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              Inference System repository
            </a>
            <a
              href="#hero"
              className="caption-4 interactive-surface text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
