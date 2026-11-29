import type { DiagramId } from "@/lib/diagrams";

export interface ArchitectureView {
  readonly id: DiagramId;
  readonly label: string;
  readonly figureLabel: string;
  readonly title: string;
  readonly caption: string;
  readonly keyPoints: readonly string[];
}

export const ARCHITECTURE_VIEWS = [
  {
    id: "system-overview",
    label: "System overview",
    figureLabel: "Figure 1",
    title: "Decoupled compute, passive storage, and Kademlia DHT",
    caption:
      "Gateway Node dispatches batch jobs to Active GPU peers, backed by a GPU free Passive Network and a two namespace Kademlia DHT.",
    keyPoints: [
      "Gateway Node selects active pipelines and maintains the batch task registry.",
      "Active Compute Network executes sequential transformer stages across volunteer GPUs.",
      "Passive Storage Network stores erasure coded checkpoints on GPU free RAM and SSD peers.",
      "Kademlia DHT tracks layer placement and peer liveness (NS1) alongside shard manifests (NS2).",
    ],
  },
  {
    id: "active-passive-recovery",
    label: "Fault recovery",
    figureLabel: "Figure 2",
    title: "Active and passive Reed Solomon (N, K) recovery",
    caption:
      "Periodic checkpoints avoid saturating GPU uplinks; (N, K) Reed Solomon shards let a replacement GPU (B3) resume via one local prefill pass.",
    keyPoints: [
      "Checkpointing occurs at stage boundaries rather than on every generated token.",
      "A Passive Entry Node splits terminal activations into k+m Reed Solomon shards.",
      "Any k of N surviving passive peers reconstruct the checkpoint after node dropout.",
      "Replacement GPU B3 rebuilds its local Key Value cache with one local prefill pass.",
    ],
  },
  {
    id: "kv-cache-streaming",
    label: "KV cache streaming",
    figureLabel: "Figure 3",
    title: "Query aware bounded VRAM Key Value streaming",
    caption:
      "Keeps the full context in CPU host RAM and streams only the top 5% to 10% relevant Key Value cache entries into GPU VRAM per token.",
    keyPoints: [
      "Full Key Value cache resides safely in CPU host RAM to prevent GPU out of memory crashes.",
      "A lightweight GPU summary filter scores relevance for the active decode token.",
      "Only the top 5% to 10% relevant entries stream across PCIe into GPU VRAM.",
      "Preserves full precision context capacity without destructive quantization loss.",
    ],
  },
] as const satisfies readonly ArchitectureView[];
