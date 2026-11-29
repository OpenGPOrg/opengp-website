import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="max-w-md space-y-4 text-left">
        <p className="caption-3 font-mono text-[var(--accent-signal)]">404</p>
        <h1 className="heading-3 text-[var(--ink-primary)]">Page not found</h1>
        <p className="body-3 text-[var(--ink-secondary)]">
          The requested route does not exist on the OpenGP project showcase.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="button-md interactive-surface inline-flex items-center justify-center rounded-lg bg-[var(--ink-primary)] px-3 py-2 text-white hover:bg-[var(--accent-signal)]"
          >
            Return to project overview
          </Link>
        </div>
      </div>
    </section>
  );
}
