export interface ExperimentStat {
  readonly value: string;
  readonly label: string;
}

export const EXPERIMENT_STATS = [
  {
    value: "2 nodes",
    label: "RTX 3060 (6 GB) and RTX 4070 Ti (16 GB) connected over University TCP",
  },
  {
    value: "Qwen2.5-7B",
    label: "Instruct, 28 transformer layers, full FP16, 100% GPU VRAM resident",
  },
  {
    value: "1 to 9 hops",
    label: "Benchmarked across Large Context, Medium Chat, and Small Chat",
  },
  {
    value: "> 100 ms",
    label: "Inter token latency at 5 or more hops, rendering interactive chat infeasible",
  },
] as const satisfies readonly ExperimentStat[];

export const EXPERIMENT_KEY_FINDING =
  "Network hops compound sequential decoding latency: at 5 or more hops, inter token latency exceeds 100 ms (below 10 tokens per second), rendering interactive chat infeasible and experimentally justifying OpenGP's focus on non interactive batch inference.";
