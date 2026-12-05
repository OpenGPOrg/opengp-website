export type BenchmarkSuiteId = "cuda" | "cpu";

export type BackendId = "opengp" | "llama_cpp" | "mesh_llm";

export interface BenchmarkMetricStats {
  readonly mean: number;
  readonly median: number;
  readonly std: number;
  readonly min: number;
  readonly max: number;
}

export interface BackendBenchmarkRow {
  readonly id: BackendId;
  readonly label: string;
  readonly isOurs: boolean;
  readonly promptTokens: number;
  readonly generatedTokens: number;
  readonly prefillTps: BenchmarkMetricStats;
  readonly prefillMs: BenchmarkMetricStats;
  readonly decodeTps: BenchmarkMetricStats;
  readonly decodeMs: BenchmarkMetricStats;
  readonly wallMs: BenchmarkMetricStats;
  readonly timingBadge: string | null;
}

export interface BenchmarkTakeaway {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface BenchmarkSuite {
  readonly id: BenchmarkSuiteId;
  readonly tabLabel: string;
  readonly shortHardware: string;
  readonly modelName: string;
  readonly timestamp: string;
  readonly sourceFile: string;
  readonly hardwareSummary: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly protocolSummary: string;
  readonly takeaways: readonly BenchmarkTakeaway[];
  readonly backends: readonly BackendBenchmarkRow[];
  readonly methodologyNote: string;
}

export const INFERENCE_BENCHMARK_SUITES = [
  {
    id: "cuda",
    tabLabel: "CUDA GPU",
    shortHardware: "RTX 4070 Ti SUPER · Qwen3-8B",
    modelName: "Qwen3-8B-Q4_K_M.gguf",
    timestamp: "2026-12-05",
    sourceFile: "benchmark_results/results_cuda.json",
    hardwareSummary: [
      { label: "GPU", value: "NVIDIA RTX 4070 Ti SUPER (16 GiB)" },
      { label: "CPU", value: "Intel Core i7-13700 (24 threads)" },
      { label: "Model", value: "Qwen3-8B-Q4_K_M.gguf" },
      { label: "Protocol", value: "20 runs · 2 warmup · 200 gen tokens · FP16 KV" },
    ],
    protocolSummary:
      "Context 2048, FP16 KV cache, prefix caching disabled, 20 measured runs after 2 warmups.",
    takeaways: [
      {
        value: "3,803.7 tok/s",
        label: "OpenGP prefill throughput",
        detail: "8.7% faster than llama.cpp (3,498.0 tok/s) on cold prompt evaluation.",
      },
      {
        value: "109.04 tok/s",
        label: "OpenGP decode throughput",
        detail: "92.2% of llama.cpp and 96.6% of mesh_llm with ±0.03 tok/s stability.",
      },
      {
        value: "2,606.4 ms",
        label: "OpenGP mean wall time",
        detail: "1.8% faster end to end than llama.cpp (2,654.3 ms) including load.",
      },
    ],
    backends: [
      {
        id: "opengp",
        label: "OpenGP (ours)",
        isOurs: true,
        promptTokens: 102,
        generatedTokens: 200,
        prefillTps: { mean: 3803.69, median: 3805.85, std: 7.94, min: 3780.0, max: 3814.1 },
        prefillMs: { mean: 26.82, median: 26.8, std: 0.06, min: 26.7, max: 27.0 },
        decodeTps: { mean: 109.04, median: 109.04, std: 0.03, min: 108.98, max: 109.11 },
        decodeMs: { mean: 1834.22, median: 1834.2, std: 0.49, min: 1833.1, max: 1835.2 },
        wallMs: { mean: 2606.41, median: 2601.84, std: 16.54, min: 2589.26, max: 2653.12 },
        timingBadge: null,
      },
      {
        id: "llama_cpp",
        label: "llama.cpp",
        isOurs: false,
        promptTokens: 92,
        generatedTokens: 199,
        prefillTps: { mean: 3497.99, median: 3498.16, std: 15.75, min: 3448.28, max: 3521.8 },
        prefillMs: { mean: 26.3, median: 26.3, std: 0.12, min: 26.12, max: 26.68 },
        decodeTps: { mean: 118.31, median: 118.31, std: 0.02, min: 118.27, max: 118.35 },
        decodeMs: { mean: 1681.98, median: 1681.99, std: 0.27, min: 1681.46, max: 1682.57 },
        wallMs: { mean: 2654.32, median: 2658.64, std: 12.23, min: 2609.92, max: 2667.17 },
        timingBadge: null,
      },
      {
        id: "mesh_llm",
        label: "mesh_llm",
        isOurs: false,
        promptTokens: 96,
        generatedTokens: 200,
        prefillTps: { mean: 22099.95, median: 23046.04, std: 3335.36, min: 12987.64, max: 25677.11 },
        prefillMs: { mean: 4.48, median: 4.17, std: 0.94, min: 3.74, max: 7.39 },
        decodeTps: { mean: 112.82, median: 112.8, std: 0.14, min: 112.61, max: 113.22 },
        decodeMs: { mean: 1772.76, median: 1773.02, std: 2.18, min: 1766.49, max: 1776.05 },
        wallMs: { mean: 1779.37, median: 1779.2, std: 2.21, min: 1775.38, max: 1784.31 },
        timingBadge: "Server timings",
      },
    ],
    methodologyNote:
      "OpenGP and llama.cpp execute as fresh invocations per iteration, so wall time includes model startup overhead. mesh_llm runs as a persistent server reporting server timings, which excludes per run cold load and exhibits high CUDA prefill variance (±3,335 tok/s). Token counts differ slightly by tokenizer template (102, 92, and 96 prompt tokens).",
  },
  {
    id: "cpu",
    tabLabel: "CPU",
    shortHardware: "Core i3-10110U · Qwen3-4B",
    modelName: "Qwen3-4B-Q4_K_M.gguf",
    timestamp: "2026-12-05",
    sourceFile: "benchmark_results/results_cpu.json",
    hardwareSummary: [
      { label: "CPU", value: "Intel Core i3-10110U @ 2.10GHz" },
      { label: "Cores", value: "4 logical CPUs (x86_64 Linux)" },
      { label: "Model", value: "Qwen3-4B-Q4_K_M.gguf" },
      { label: "Protocol", value: "20 runs · 2 warmup · 20 gen tokens · FP16 KV" },
    ],
    protocolSummary:
      "Context 2048, FP16 KV cache, prefix caching disabled, 20 measured runs after 2 warmups.",
    takeaways: [
      {
        value: "5.42 tok/s",
        label: "Fastest CPU decode",
        detail: "Outperforms llama.cpp by 5.6% (5.13 tok/s) and mesh_llm by 7.7% (5.03 tok/s).",
      },
      {
        value: "13.67 tok/s",
        label: "OpenGP prefill throughput",
        detail: "10.6% faster than llama.cpp (12.36 tok/s) with the tightest variance (±0.08 tok/s).",
      },
      {
        value: "11,650.4 ms",
        label: "OpenGP mean wall time",
        detail: "11.0% faster end to end than llama.cpp (13,090.3 ms) across 20 runs.",
      },
    ],
    backends: [
      {
        id: "opengp",
        label: "OpenGP (ours)",
        isOurs: true,
        promptTokens: 102,
        generatedTokens: 20,
        prefillTps: { mean: 13.67, median: 13.65, std: 0.08, min: 13.6, max: 13.8 },
        prefillMs: { mean: 7463.47, median: 7470.9, std: 37.46, min: 7393.0, max: 7516.9 },
        decodeTps: { mean: 5.42, median: 5.49, std: 0.13, min: 5.15, max: 5.55 },
        decodeMs: { mean: 3693.43, median: 3640.9, std: 87.48, min: 3606.7, max: 3887.0 },
        wallMs: { mean: 11650.42, median: 11628.23, std: 76.09, min: 11556.29, max: 11827.13 },
        timingBadge: null,
      },
      {
        id: "llama_cpp",
        label: "llama.cpp",
        isOurs: false,
        promptTokens: 92,
        generatedTokens: 19,
        prefillTps: { mean: 12.36, median: 12.38, std: 0.32, min: 11.62, max: 12.74 },
        prefillMs: { mean: 7447.23, median: 7434.01, std: 197.23, min: 7219.85, max: 7916.55 },
        decodeTps: { mean: 5.13, median: 5.17, std: 0.16, min: 4.71, max: 5.3 },
        decodeMs: { mean: 3707.69, median: 3675.26, std: 119.83, min: 3582.06, max: 4031.96 },
        wallMs: { mean: 13090.33, median: 13052.23, std: 317.66, min: 12718.0, max: 13857.88 },
        timingBadge: null,
      },
      {
        id: "mesh_llm",
        label: "mesh_llm",
        isOurs: false,
        promptTokens: 96,
        generatedTokens: 20,
        prefillTps: { mean: 13.86, median: 13.98, std: 0.26, min: 13.24, max: 14.08 },
        prefillMs: { mean: 6929.19, median: 6864.87, std: 131.55, min: 6815.91, max: 7248.23 },
        decodeTps: { mean: 5.03, median: 5.06, std: 0.1, min: 4.83, max: 5.14 },
        decodeMs: { mean: 3975.92, median: 3950.22, std: 79.1, min: 3889.64, max: 4143.17 },
        wallMs: { mean: 10911.53, median: 10852.06, std: 182.18, min: 10731.52, max: 11301.15 },
        timingBadge: "Server timings",
      },
    ],
    methodologyNote:
      "Measured on a 4 thread laptop CPU with Qwen3-4B Q4_K_M. OpenGP leads decode throughput and achieves the lowest prefill latency variance (±37.5 ms vs ±197.2 ms for llama.cpp). mesh_llm reports persistent server timings without per run process startup.",
  },
] as const satisfies readonly BenchmarkSuite[];
