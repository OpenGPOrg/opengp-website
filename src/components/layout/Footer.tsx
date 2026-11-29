import { GithubLogo, ArrowUpRight, ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { NAV_ITEMS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)] transition-colors duration-300">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full opacity-20 blur-[90px]"
        style={{
          background: "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.4), rgba(6, 182, 212, 0.2), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Brand Info */}
          <div className="max-w-md space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 shadow-sm shadow-emerald-500/20">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <rect x="9" y="9" width="6" height="6" />
                  <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                </svg>
              </div>
              <span className="font-bold tracking-tight text-lg text-[var(--ink-primary)]">OpenGP</span>
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-400 border border-emerald-500/20">
                v0.1-alpha
              </span>
            </div>

            <p className="body-6 text-[var(--ink-secondary)] leading-relaxed">
              Decentralized peer-to-peer volunteer computing system for fault-tolerant, memory-bounded distributed LLM batch inference. Supervised by Dr. Adeesha Wijayasiri.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs font-mono text-[var(--ink-tertiary)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Fault-Tolerant P2P Architecture Ready</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 max-w-md">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="caption-1 text-[var(--ink-secondary)] transition-colors hover:text-emerald-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#references"
              className="caption-1 text-[var(--ink-secondary)] transition-colors hover:text-emerald-400"
            >
              References
            </a>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
          <p className="caption-4 text-[var(--ink-tertiary)]">
            OpenGP Research & Distributed Systems Engineering (2026 to 2027).
          </p>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/OpenGPOrg/Inference-System"
              target="_blank"
              rel="noopener noreferrer"
              className="caption-3 inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
            >
              <GithubLogo size={15} weight="fill" />
              <span>GitHub Organization</span>
              <ArrowUpRight size={12} weight="bold" />
            </a>

            <a
              href="#hero"
              className="caption-3 inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp size={12} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
