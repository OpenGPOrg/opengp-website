import type { SupportLevel } from "@/data/related-work";
import type { MilestoneStatus } from "@/data/timeline";

interface SupportBadgeProps {
  readonly level: SupportLevel;
}

export function SupportBadge({ level }: SupportBadgeProps) {
  switch (level) {
    case "yes":
      return (
        <span className="caption-3 inline-flex rounded-md border border-[var(--status-pass-border)] bg-[var(--status-pass-bg)] px-2 py-0.5 text-[var(--status-pass-fg)]">
          Yes
        </span>
      );
    case "partial":
      return (
        <span className="caption-3 inline-flex rounded-md border border-[var(--status-partial-border)] bg-[var(--status-partial-bg)] px-2 py-0.5 text-[var(--status-partial-fg)]">
          Partial
        </span>
      );
    case "no":
      return (
        <span className="caption-3 inline-flex rounded-md border border-[var(--status-fail-border)] bg-[var(--status-fail-bg)] px-2 py-0.5 text-[var(--status-fail-fg)]">
          No
        </span>
      );
    case "na":
      return (
        <span className="caption-4 inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[var(--ink-tertiary)]">
          N/A
        </span>
      );
    default: {
      const _exhaustive: never = level;
      throw new Error(`Unhandled support level: ${_exhaustive}`);
    }
  }
}

interface MilestoneBadgeProps {
  readonly status: MilestoneStatus;
}

export function MilestoneBadge({ status }: MilestoneBadgeProps) {
  switch (status) {
    case "completed":
      return (
        <span className="caption-3 inline-flex rounded-md border border-[var(--status-pass-border)] bg-[var(--status-pass-bg)] px-2 py-0.5 text-[var(--status-pass-fg)]">
          Completed
        </span>
      );
    case "in-progress":
      return (
        <span className="caption-3 inline-flex rounded-md border border-[var(--accent-signal)] bg-[var(--accent-surface)] px-2 py-0.5 text-[var(--accent-signal)]">
          In progress
        </span>
      );
    case "upcoming":
      return (
        <span className="caption-4 inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[var(--ink-secondary)]">
          Planned
        </span>
      );
    default: {
      const _exhaustive: never = status;
      throw new Error(`Unhandled milestone status: ${_exhaustive}`);
    }
  }
}
