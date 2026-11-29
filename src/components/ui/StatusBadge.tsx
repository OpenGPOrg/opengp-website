import type { SupportLevel } from "@/data/related-work";
import type { MilestoneStatus } from "@/data/timeline";

interface SupportBadgeProps {
  readonly level: SupportLevel;
}

export function SupportBadge({ level }: SupportBadgeProps) {
  switch (level) {
    case "yes":
      return (
        <span className="caption-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-emerald-400 font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Yes
        </span>
      );
    case "partial":
      return (
        <span className="caption-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-amber-400 font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          Partial
        </span>
      );
    case "no":
      return (
        <span className="caption-3 inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 text-rose-400">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          No
        </span>
      );
    case "na":
      return (
        <span className="caption-4 inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-0.5 text-[var(--ink-tertiary)]">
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
        <span className="caption-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-emerald-400 font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Completed
        </span>
      );
    case "in-progress":
      return (
        <span className="caption-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/15 px-3 py-1 text-cyan-300 font-semibold animate-pulse">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          In Progress
        </span>
      );
    case "upcoming":
      return (
        <span className="caption-4 inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-1 text-[var(--ink-secondary)]">
          Planned
        </span>
      );
    default: {
      const _exhaustive: never = status;
      throw new Error(`Unhandled milestone status: ${_exhaustive}`);
    }
  }
}
