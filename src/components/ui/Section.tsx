import type { ReactNode } from "react";

interface SectionProps {
  readonly id?: string;
  readonly surface?: "base" | "subtle";
  readonly children: ReactNode;
}

export function Section({ id, surface = "base", children }: SectionProps) {
  const surfaceClass =
    surface === "subtle"
      ? "bg-[var(--surface-subtle)] border-y border-[var(--border-hairline)]"
      : "bg-[var(--surface-base)]";

  return (
    <section id={id} className={`${surfaceClass} py-16 md:py-24`}>
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}
