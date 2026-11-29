import { HERO_PROOF_ITEMS } from "@/data/navigation";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";

interface HeroSectionProps {
  readonly overviewDiagram: string;
}

export function HeroSection({ overviewDiagram }: HeroSectionProps) {
  return (
    <section id="hero" className="bg-[var(--surface-base)] pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-[680px]">
          <p className="caption-1 font-mono text-[var(--accent-signal)]">
            Team OpenGP Final Year Research Project
          </p>

          <h1 className="heading-1 mt-4 text-[var(--ink-primary)]">
            Distributed LLM inference
            <br />
            across volunteer consumer GPUs
          </h1>

          <p className="body-3 mt-6 max-w-[680px] text-[var(--ink-secondary)]">
            OpenGP pools heterogeneous volunteer hardware for non interactive batch
            inference. It prevents out of memory crashes with bounded Key Value cache
            streaming and survives mid job node dropouts with Reed Solomon erasure coded
            recovery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#architecture"
              className="button-md interactive-surface inline-flex items-center justify-center rounded-lg bg-[var(--btn-primary-bg)] px-3 py-2 text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-fg)]"
            >
              Explore system architecture
            </a>
            <a
              href="#progress"
              className="button-md interactive-surface inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-base)] px-3 py-2 text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
            >
              View current engineering progress
            </a>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-4 border-y border-[var(--border-hairline)] py-6 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PROOF_ITEMS.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="caption-4 text-[var(--ink-tertiary)]">{item.label}</dt>
              <dd className="title-4 text-[var(--ink-primary)]">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <MermaidDiagram
            code={overviewDiagram}
            title="OpenGP System Overview"
            figureLabel="Overview"
            sourcePath="src/diagrams/system-overview.mmd"
            caption="Gateway Node dispatches batch jobs across Active GPU peers, backed by a GPU free Passive Storage Network and a Kademlia DHT overlay."
            eager
          />
        </div>
      </div>
    </section>
  );
}
