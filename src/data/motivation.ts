export interface MotivationPillar {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly points: readonly {
    readonly lead?: string;
    readonly text: string;
  }[];
}

export const MOTIVATION_PILLARS: readonly MotivationPillar[] = [
  {
    id: "two-phase",
    category: "Stateful two phase execution",
    title: "Prefill versus decode",
    points: [
      {
        lead: "Prefill",
        text: "Processes all prompt tokens in parallel, saturates compute, initializes the Key Value cache, and determines Time to First Token (TTFT).",
      },
      {
        lead: "Decode",
        text: "Generates tokens autoregressively one step at a time, stresses memory bandwidth, expands the Key Value cache per token in every layer, and determines Time per Output Token (TPOT).",
      },
    ],
  },
  {
    id: "memory",
    category: "Memory bottleneck",
    title: "Model weights and growing Key Value cache",
    points: [
      {
        lead: "Model weights",
        text: "Llama 3.3 70B requires 140 GB in FP16 (40 GB in Q4_K_M), while Llama 4 Scout 109B MoE requires roughly 218 GB in FP16 (55 GB in Q4_K_M).",
      },
      {
        lead: "Cache growth",
        text: "On Llama 3.1 or 3.3 70B at 16 bit precision, the Key Value cache reaches 10 GiB at 32K context and 40 GiB at 128K context, exceeding 24 GB consumer GPUs.",
      },
    ],
  },
  {
    id: "pipeline",
    category: "Distribution strategy",
    title: "Model pipeline parallelism",
    points: [
      {
        text: "Transformer layers are partitioned into sequential stages assigned across volunteer nodes. Adjacent peers exchange only intermediate activations, allowing models larger than any single GPU to execute across consumer devices.",
      },
    ],
  },
  {
    id: "volunteer",
    category: "Volunteer computing reality",
    title: "Heterogeneous and dynamic peers",
    points: [
      {
        text: "Unlike stateless CPU volunteer systems such as GIMPS or BOINC SETI@home, GPU volunteer networks combine uneven VRAM capacities, diverse drivers, and variable links where peers can disconnect mid job.",
      },
    ],
  },
];

export const PROBLEM_STATEMENT =
  "How can organizations run distributed LLM inference across volunteers' personal devices without crashing from tight GPU memory limits or losing expensive progress when volunteer nodes unexpectedly disconnect?";
