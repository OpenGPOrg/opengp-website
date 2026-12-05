import { ArrowRight, CheckCircle, Cpu, HardDrives, ShieldCheck, Sparkle, Lightning } from "@phosphor-icons/react/dist/ssr";
import { HERO_PROOF_ITEMS } from "@/data/navigation";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";

interface HeroSectionProps {
  readonly overviewDiagram: string;
}

export function HeroSection({ overviewDiagram }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-tech-grid pb-20 pt-28 md:pb-28 md:pt-36 transition-colors duration-300"
    >
      {/* Ambient background glows inspired by DefenseStation & Treeunfe */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-35 blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.45) 0%, rgba(6, 182, 212, 0.25) 45%, rgba(99, 102, 241, 0.1) 75%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Cybernetic Accent Crosshairs & Corner Brackets */}
      <div className="pointer-events-none absolute left-6 top-24 hidden select-none font-mono text-[11px] text-emerald-500/30 lg:block">
        ┌── [NETWORK.OPENGP.ACTIVE]
      </div>
      <div className="pointer-events-none absolute right-6 top-24 hidden select-none font-mono text-[11px] text-emerald-500/30 lg:block">
        [FAULT_TOLERANT_MESH] ──┐
      </div>

      {/* 4-point Sparkle Stars (inspired by DefenseStation) */}
      <div className="pointer-events-none absolute left-12 top-48 text-emerald-400/50 animate-twinkle hidden sm:block">
        <Sparkle size={20} weight="fill" />
      </div>
      <div className="pointer-events-none absolute right-16 top-64 text-cyan-400/40 animate-twinkle hidden sm:block" style={{ animationDelay: "1.8s" }}>
        <Sparkle size={26} weight="fill" />
      </div>
      <div className="pointer-events-none absolute right-1/4 top-36 text-teal-300/35 animate-twinkle hidden md:block" style={{ animationDelay: "0.9s" }}>
        <Sparkle size={16} weight="fill" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Header Area */}
        <div className="relative mx-auto flex flex-col items-center text-center">
          {/* Radar / Orbital Rings Centerpiece Background */}
          <div className="pointer-events-none absolute top-12 left-1/2 -z-10 -translate-x-1/2 h-[480px] w-[750px] select-none opacity-40">
            {/* Concentric rings */}
            <div className="absolute inset-x-0 mx-auto top-4 h-[420px] w-[680px] rounded-[100%] border border-emerald-500/20 animate-radar-pulse" />
            <div className="absolute inset-x-0 mx-auto top-12 h-[340px] w-[540px] rounded-[100%] border border-cyan-500/25" />
            <div className="absolute inset-x-0 mx-auto top-20 h-[260px] w-[400px] rounded-[100%] border border-emerald-400/30" />
            
            {/* Cross axis subtle guide lines */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-cyan-500/25 to-transparent" />
          </div>

          {/* Eye-catching, High-Impact Value Badges */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-4 py-1.5 backdrop-blur-md shadow-[0_0_25px_rgba(16,185,129,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="caption-3 font-semibold tracking-wide text-emerald-300">
                Next-Gen Decentralized AI Infrastructure
              </span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/30 px-3.5 py-1.5 backdrop-blur-md text-cyan-300">
              <ShieldCheck size={15} weight="fill" className="text-cyan-400" />
              <span className="caption-4 font-medium">Zero-Crash In-Flight Recovery</span>
            </div>

            <div className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-950/30 px-3.5 py-1.5 backdrop-blur-md text-purple-300">
              <Lightning size={15} weight="fill" className="text-purple-400" />
              <span className="caption-4 font-medium">Heterogeneous GPU Swarm (NVIDIA • AMD • Apple)</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="heading-1 max-w-4xl text-[var(--ink-primary)]">
            Distributed LLM inference
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              across volunteer consumer GPUs
            </span>
          </h1>

          {/* Subheading - Captivating & Punchy */}
          <p className="body-3 mt-6 max-w-2xl text-[var(--ink-secondary)] sm:text-lg">
            Turn idle gaming GPUs and consumer workstations into a unified, fault-tolerant cluster for massive LLM batch inference. Zero out-of-memory crashes. Zero lost progress when volunteer peers disconnect.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="#architecture"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-[0_0_30px_rgba(16,185,129,0.35)] transition-all duration-200 hover:bg-emerald-400 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]"
            >
              <span>Explore system architecture</span>
              <ArrowRight
                size={16}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#progress"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] backdrop-blur-md transition-all duration-200 hover:bg-white/10 hover:border-white/25"
            >
              <span>View engineering progress</span>
            </a>
          </div>

          {/* Live Node P2P Badges (Simulated Cluster Proof) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-[var(--ink-tertiary)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[var(--surface-card)] px-3 py-1 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Hardware Agnostic: Any GPU (NVIDIA • AMD • Apple Silicon 8GB-24GB+)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-[var(--surface-card)] px-3 py-1 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Decentralized Sharded DHT: Zero Data Loss on Node Dropouts
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-[var(--surface-card)] px-3 py-1 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              Dynamic KV Streaming: Infinite Batch Scaling Without OOM
            </span>
          </div>
        </div>

        {/* Proof Items Trust Bar (Inspired by Treeunfe hero bottom bar) */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
          <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {HERO_PROOF_ITEMS.map((item, idx) => {
              const icons = [
                <Cpu key="cpu" size={18} className="text-emerald-400" weight="fill" />,
                <HardDrives key="drives" size={18} className="text-cyan-400" weight="fill" />,
                <CheckCircle key="check" size={18} className="text-emerald-400" weight="fill" />,
                <ShieldCheck key="shield" size={18} className="text-teal-400" weight="fill" />,
              ];
              return (
                <div key={item.label} className="flex items-start gap-3.5 p-5 transition-colors hover:bg-white/[0.02]">
                  <div className="mt-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-2">
                    {icons[idx % icons.length]}
                  </div>
                  <div>
                    <dt className="caption-4 text-[var(--ink-tertiary)]">{item.label}</dt>
                    <dd className="title-4 font-semibold text-[var(--ink-primary)] mt-0.5">{item.value}</dd>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive System Overview Preview Card */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-6 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-emerald-500/30">
          {/* Window Mockup Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 font-mono text-xs text-[var(--ink-secondary)]">
                opengp-cluster-overview.mmd
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-400 border border-emerald-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live Architecture Visualizer
              </span>
            </div>
          </div>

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
