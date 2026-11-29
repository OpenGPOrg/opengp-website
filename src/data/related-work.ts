export type SupportLevel = "yes" | "no" | "partial" | "na";

export interface LiteratureTheme {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly items: readonly {
    readonly system: string;
    readonly summary: string;
  }[];
}

export const LITERATURE_THEMES = [
  {
    id: "scheduling",
    category: "Scheduling and allocation",
    title: "Parallax, HexGen, and SpotServe",
    items: [
      {
        system: "Parallax",
        summary:
          "Two phase scheduling (DP plus water filling) on consumer devices achieving 3.6x throughput and 3.2x lower latency, with no fault tolerance.",
      },
      {
        system: "HexGen",
        summary:
          "Asymmetric partitioning for datacenter GPUs achieving 2.3x lower latency and 4x request rate, limited to datacenters without fault tolerance.",
      },
      {
        system: "SpotServe",
        summary:
          "Dynamic reparallelization on cloud spot instances achieving 2.4x lower latency, but dependent on cloud preemption grace periods.",
      },
    ],
  },
  {
    id: "fault-tolerance",
    category: "Fault tolerance (closest baseline: Petals)",
    title: "Client bound recovery",
    items: [
      {
        system: "Petals",
        summary:
          "Caches hidden activations on the client and reroutes to a replacement server for full Key Value re prefill, bottlenecking recovery on client upload bandwidth.",
      },
      {
        system: "Parallax, MeshLLM, DeServe",
        summary:
          "Lack in flight fault handling, causing total job loss whenever an active node disconnects.",
      },
    ],
  },
  {
    id: "memory-kv",
    category: "Memory and Key Value management",
    title: "FlexGen, Prima.cpp, and DeServe",
    items: [
      {
        system: "FlexGen",
        summary:
          "Offloads across VRAM, CPU RAM, and disk (OPT 175B INT4 on 16 GB VRAM at 1 tok/s), restricted to a single node.",
      },
      {
        system: "Prima.cpp",
        summary:
          "Ring parallelism across 4 consumer devices (Llama 70B Q4K at 674 ms/tok), with high TTFT and no fault tolerance.",
      },
      {
        system: "DeServe",
        summary:
          "PCIe full duplex Key Value offloading and onloading achieving 12.6x throughput, limited to one pipeline per client without fault tolerance.",
      },
    ],
  },
] as const satisfies readonly LiteratureTheme[];

export interface ComparisonRow {
  readonly system: string;
  readonly consumerDevices: SupportLevel;
  readonly distributed: SupportLevel;
  readonly faultTolerance: SupportLevel;
  readonly lowVramPressure: SupportLevel;
  readonly batchWorkload: SupportLevel;
  readonly highlighted?: boolean;
}

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    system: "HexGen / DistServe / HexGen-2",
    consumerDevices: "no",
    distributed: "yes",
    faultTolerance: "no",
    lowVramPressure: "no",
    batchWorkload: "na",
  },
  {
    system: "SpotServe",
    consumerDevices: "no",
    distributed: "yes",
    faultTolerance: "partial",
    lowVramPressure: "no",
    batchWorkload: "na",
  },
  {
    system: "Petals",
    consumerDevices: "yes",
    distributed: "yes",
    faultTolerance: "yes",
    lowVramPressure: "no",
    batchWorkload: "no",
  },
  {
    system: "DeServe / BloomBee",
    consumerDevices: "yes",
    distributed: "yes",
    faultTolerance: "no",
    lowVramPressure: "no",
    batchWorkload: "yes",
  },
  {
    system: "Parallax / Prima.cpp / MeshLLM",
    consumerDevices: "yes",
    distributed: "yes",
    faultTolerance: "no",
    lowVramPressure: "no",
    batchWorkload: "no",
  },
  {
    system: "Harvest",
    consumerDevices: "no",
    distributed: "yes",
    faultTolerance: "no",
    lowVramPressure: "no",
    batchWorkload: "no",
  },
  {
    system: "FlexGen",
    consumerDevices: "yes",
    distributed: "no",
    faultTolerance: "na",
    lowVramPressure: "yes",
    batchWorkload: "yes",
  },
  {
    system: "OpenGP (Proposed)",
    consumerDevices: "yes",
    distributed: "yes",
    faultTolerance: "yes",
    lowVramPressure: "yes",
    batchWorkload: "yes",
    highlighted: true,
  },
];
