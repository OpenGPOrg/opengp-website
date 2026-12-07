import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";

export type BenchmarkDeviceCategory = "cuda" | "vulkan" | "metal" | "cpu";

export interface BenchmarkMetricStats {
  readonly mean: number;
  readonly median: number;
  readonly std: number;
  readonly min: number;
  readonly max: number;
}

export interface TokenCountSummary {
  readonly min: number;
  readonly max: number;
  readonly mean: number;
  readonly isVariable: boolean;
}

export interface BackendBenchmarkRow {
  readonly id: string;
  readonly label: string;
  readonly isOurs: boolean;
  readonly runCount: number;
  readonly promptTokens: TokenCountSummary;
  readonly generatedTokens: TokenCountSummary;
  readonly prefillTps: BenchmarkMetricStats;
  readonly prefillMs: BenchmarkMetricStats;
  readonly decodeTps: BenchmarkMetricStats;
  readonly decodeMs: BenchmarkMetricStats;
  readonly wallMs: BenchmarkMetricStats;
  readonly timingBadge: string | null;
  readonly isServerTiming: boolean;
}

export interface BenchmarkTakeaway {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface BenchmarkSuiteData {
  readonly id: string;
  readonly deviceCategory: BenchmarkDeviceCategory;
  readonly deviceLabel: string;
  readonly modelDisplayName: string;
  readonly modelFileName: string;
  readonly quantization: string;
  readonly paramLabel: string;
  readonly timestampDate: string;
  readonly sourceFile: string;
  readonly iterations: number;
  readonly warmup: number;
  readonly maxTokens: number;
  readonly ctxSize: number;
  readonly kvPrecision: string;
  readonly iterCooldownSec: number;
  readonly backendCooldownSec: number;
  readonly hardwareSummary: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly protocolSummary: string;
  readonly takeaways: readonly BenchmarkTakeaway[];
  readonly backends: readonly BackendBenchmarkRow[];
  readonly methodologyNote: string;
  readonly opengpVsLlamaPrefillPct: number | null;
  readonly opengpVsLlamaDecodePct: number | null;
  readonly opengpVsIkDecodePct: number | null;
  readonly opengpVsMeshDecodePct: number | null;
}

interface RawRun {
  readonly iteration: number;
  readonly prompt_tokens: number;
  readonly generated_tokens: number;
  readonly prefill_ms: number;
  readonly prefill_tps: number;
  readonly decode_ms: number;
  readonly decode_tps: number;
  readonly wall_ms: number;
  readonly notes?: string;
}

interface RawBackendResult {
  readonly backend: string;
  readonly status: string;
  readonly reason?: string;
  readonly runs: readonly RawRun[];
}

interface RawBenchmarkFile {
  readonly timestamp: string;
  readonly hardware_info: {
    readonly os?: string;
    readonly arch?: string;
    readonly logical_cpus?: number;
    readonly cpu_model?: string;
    readonly gpus?: readonly string[];
    readonly initial_cpu_temp_c?: number;
  };
  readonly config: {
    readonly model: string;
    readonly device: string;
    readonly gpu_flavor?: string;
    readonly kv_precision?: string;
    readonly allow_prefix_cache?: boolean;
    readonly iter_cooldown?: number;
    readonly backend_cooldown?: number;
    readonly iterations: number;
    readonly warmup: number;
    readonly max_tokens: number;
    readonly ctx_size: number;
  };
  readonly results: readonly RawBackendResult[];
}

const BENCHMARKS_DIR = path.join(process.cwd(), "benchmark_results");

const BACKEND_LABELS: Readonly<Record<string, string>> = {
  opengp: "OpenGP (ours)",
  llama_cpp: "llama.cpp",
  ik_llama_cpp: "ik_llama.cpp",
  mesh_llm: "mesh_llm",
};

const DEVICE_LABELS: Readonly<Record<BenchmarkDeviceCategory, string>> = {
  cuda: "CUDA GPU",
  vulkan: "Vulkan GPU",
  metal: "Apple Metal",
  cpu: "CPU",
};

const DEVICE_ORDER: Readonly<Record<BenchmarkDeviceCategory, number>> = {
  cuda: 0,
  metal: 1,
  vulkan: 2,
  cpu: 3,
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function computeStats(values: readonly number[]): BenchmarkMetricStats {
  if (values.length === 0) {
    return { mean: 0, median: 0, std: 0, min: 0, max: 0 };
  }
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / values.length;
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 1
      ? (sorted[mid] ?? 0)
      : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
  const variance =
    values.length > 1
      ? values.reduce((acc, v) => acc + (v - mean) ** 2, 0) / (values.length - 1)
      : 0;
  return {
    mean: round2(mean),
    median: round2(median),
    std: round2(Math.sqrt(variance)),
    min: round2(sorted[0] ?? 0),
    max: round2(sorted[sorted.length - 1] ?? 0),
  };
}

function summarizeTokens(values: readonly number[]): TokenCountSummary {
  if (values.length === 0) {
    return { min: 0, max: 0, mean: 0, isVariable: false };
  }
  let min = values[0] ?? 0;
  let max = values[0] ?? 0;
  let sum = 0;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
    sum += v;
  }
  return {
    min,
    max,
    mean: Math.round((sum / values.length) * 10) / 10,
    isVariable: min !== max,
  };
}

function resolveDeviceCategory(raw: RawBenchmarkFile): BenchmarkDeviceCategory {
  const dev = raw.config.device.toLowerCase();
  if (dev === "cpu") return "cpu";
  const flavor = (raw.config.gpu_flavor ?? "").toLowerCase();
  if (flavor === "vulkan") return "vulkan";
  if (flavor === "metal") return "metal";
  return "cuda";
}

function parseModelMetadata(modelPath: string): {
  readonly modelFileName: string;
  readonly modelDisplayName: string;
  readonly quantization: string;
  readonly paramLabel: string;
  readonly paramSortKey: number;
} {
  const modelFileName = path.basename(modelPath);
  const stem = modelFileName.replace(/\.gguf$/i, "");
  const quantMatch = stem.match(/(Q\d+_[A-Z0-9_]+|IQ\d+_[A-Z0-9_]+|F16|BF16)$/i);
  const quantization = quantMatch?.[1]?.toUpperCase() ?? "GGUF";
  const baseName = quantMatch ? stem.slice(0, quantMatch.index).replace(/[-_]+$/, "") : stem;

  const paramMatch = baseName.match(/(\d+(?:\.\d+)?)\s*B\b/i);
  const paramSortKey = paramMatch?.[1] ? Number.parseFloat(paramMatch[1]) : 0;
  const paramLabel = paramMatch?.[1] ? `${paramMatch[1]}B` : "LLM";

  const modelDisplayName = baseName
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => {
      if (/^\d+(?:\.\d+)?b$/i.test(part)) return part.toUpperCase();
      if (/^v\d/i.test(part)) return part.toLowerCase();
      if (part.toLowerCase() === "qwen3.5") return "Qwen3.5";
      if (part.toLowerCase() === "qwen3") return "Qwen3";
      if (part.toLowerCase() === "falcon3") return "Falcon3";
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");

  return {
    modelFileName,
    modelDisplayName,
    quantization,
    paramLabel,
    paramSortKey,
  };
}

function shortenCpuName(cpuModel: string): string {
  return cpuModel
    .replace(/\(R\)/g, "")
    .replace(/\(TM\)/g, "")
    .replace(/\s+CPU\s+@/i, " @")
    .replace(/13th Gen /i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function shortenGpuName(gpuStr: string): string {
  const cleaned = gpuStr.replace(/^NVIDIA\s+GeForce\s+/i, "NVIDIA ");
  const parts = cleaned.split(",");
  const name = parts[0]?.trim() ?? cleaned;
  const memMatch = parts[1]?.match(/(\d+)\s*MiB/i);
  if (memMatch?.[1]) {
    const gib = Math.round(Number.parseInt(memMatch[1], 10) / 1024);
    return `${name} (${gib} GiB)`;
  }
  return name;
}

function formatSignedPct(ratioMinusOne: number): string {
  const pct = ratioMinusOne * 100;
  const abs = Math.abs(pct).toFixed(1);
  return pct >= 0 ? `+${abs}%` : `${abs}% lower`;
}

function formatCompactNum(n: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: n >= 1000 ? 1 : 2,
    maximumFractionDigits: n >= 1000 ? 1 : 2,
  }).format(n);
}

function buildTakeaways(
  backends: readonly BackendBenchmarkRow[],
): {
  readonly takeaways: readonly BenchmarkTakeaway[];
  readonly opengpVsLlamaPrefillPct: number | null;
  readonly opengpVsLlamaDecodePct: number | null;
  readonly opengpVsIkDecodePct: number | null;
  readonly opengpVsMeshDecodePct: number | null;
} {
  const og = backends.find((b) => b.id === "opengp");
  const lc = backends.find((b) => b.id === "llama_cpp");
  const ik = backends.find((b) => b.id === "ik_llama_cpp");
  const ml = backends.find((b) => b.id === "mesh_llm");

  const opengpVsLlamaPrefillPct =
    og && lc && lc.prefillTps.mean > 0
      ? round2((og.prefillTps.mean / lc.prefillTps.mean - 1) * 100)
      : null;
  const opengpVsLlamaDecodePct =
    og && lc && lc.decodeTps.mean > 0
      ? round2((og.decodeTps.mean / lc.decodeTps.mean - 1) * 100)
      : null;
  const opengpVsIkDecodePct =
    og && ik && ik.decodeTps.mean > 0
      ? round2((og.decodeTps.mean / ik.decodeTps.mean - 1) * 100)
      : null;
  const opengpVsMeshDecodePct =
    og && ml && ml.decodeTps.mean > 0
      ? round2((og.decodeTps.mean / ml.decodeTps.mean - 1) * 100)
      : null;

  if (!og) {
    return {
      takeaways: [],
      opengpVsLlamaPrefillPct,
      opengpVsLlamaDecodePct,
      opengpVsIkDecodePct,
      opengpVsMeshDecodePct,
    };
  }

  const prefillDetails: string[] = [];
  if (lc && opengpVsLlamaPrefillPct !== null) {
    const delta = og.prefillTps.mean / lc.prefillTps.mean - 1;
    prefillDetails.push(
      delta >= 0
        ? `${(delta * 100).toFixed(1)}% faster than llama.cpp`
        : `${Math.abs(delta * 100).toFixed(1)}% behind llama.cpp`,
    );
  }
  if (ik && ik.prefillTps.mean > 0) {
    const delta = og.prefillTps.mean / ik.prefillTps.mean - 1;
    if (delta >= 0.01) {
      prefillDetails.push(`${(delta * 100).toFixed(1)}% faster than ik_llama.cpp`);
    } else if (delta <= -0.01) {
      prefillDetails.push(`${((og.prefillTps.mean / ik.prefillTps.mean) * 100).toFixed(1)}% of ik_llama.cpp`);
    }
  }

  const decodeDetails: string[] = [];
  if (lc && lc.decodeTps.mean > 0) {
    const parity = (og.decodeTps.mean / lc.decodeTps.mean) * 100;
    decodeDetails.push(
      parity >= 100
        ? `+${(parity - 100).toFixed(1)}% vs llama.cpp`
        : `${parity.toFixed(1)}% of llama.cpp`,
    );
  }
  if (ml && ml.decodeTps.mean > 0) {
    const delta = og.decodeTps.mean / ml.decodeTps.mean - 1;
    decodeDetails.push(`${formatSignedPct(delta)} vs mesh_llm`);
  }

  const wallDetails: string[] = [];
  if (lc && lc.wallMs.mean > 0) {
    const wallFaster = (1 - og.wallMs.mean / lc.wallMs.mean) * 100;
    wallDetails.push(
      wallFaster >= 0
        ? `${wallFaster.toFixed(1)}% faster wall time than llama.cpp`
        : `${Math.abs(wallFaster).toFixed(1)}% slower wall time than llama.cpp`,
    );
  }
  if (og.generatedTokens.isVariable) {
    wallDetails.push(
      `avg ${og.generatedTokens.mean} tokens due to early EOT stop`,
    );
  } else {
    wallDetails.push(`±${formatCompactNum(og.decodeTps.std)} tok/s decode spread`);
  }

  const takeaways: BenchmarkTakeaway[] = [
    {
      value: `${formatCompactNum(og.prefillTps.mean)} tok/s`,
      label: "OpenGP prefill throughput",
      detail: prefillDetails.length > 0 ? `${prefillDetails.join("; ")}.` : "Cold prompt evaluation speed.",
    },
    {
      value: `${formatCompactNum(og.decodeTps.mean)} tok/s`,
      label: "OpenGP decode throughput",
      detail: decodeDetails.length > 0 ? `${decodeDetails.join("; ")}.` : "Autoregressive decode speed.",
    },
    {
      value: `${new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(og.wallMs.mean)} ms`,
      label: "OpenGP mean wall time",
      detail: wallDetails.length > 0 ? `${wallDetails.join("; ")}.` : "End to end invocation latency.",
    },
  ];

  return {
    takeaways,
    opengpVsLlamaPrefillPct,
    opengpVsLlamaDecodePct,
    opengpVsIkDecodePct,
    opengpVsMeshDecodePct,
  };
}

function buildMethodologyNote(
  raw: RawBenchmarkFile,
  backends: readonly BackendBenchmarkRow[],
): string {
  const parts: string[] = [];
  const hasServer = backends.some((b) => b.isServerTiming);
  const hasMmap = backends.some((b) => b.timingBadge === "mmap");
  const variableGen = backends.find((b) => b.generatedTokens.isVariable);

  if (hasServer) {
    parts.push(
      "OpenGP, llama.cpp, and ik_llama.cpp run fresh per iteration (wall time includes startup), while mesh_llm reports persistent server timings without per run cold load.",
    );
  }
  if (hasMmap) {
    parts.push("ik_llama.cpp runs with memory mapped weights (mmap).");
  }
  if ((raw.config.iter_cooldown ?? 0) > 0 || (raw.config.backend_cooldown ?? 0) > 0) {
    parts.push(
      `Thermal stabilization applied: ${raw.config.iter_cooldown ?? 0}s between iterations and ${raw.config.backend_cooldown ?? 0}s between backends.`,
    );
  }
  if (variableGen) {
    parts.push(
      `${variableGen.label} stopped early on end of turn tokens across some runs (${variableGen.generatedTokens.min} to ${variableGen.generatedTokens.max} tokens, mean ${variableGen.generatedTokens.mean}), reducing mean wall time while decode tok/s remains token normalized.`,
    );
  }
  parts.push(
    "Minor prompt token count differences reflect each backend's default tokenizer template.",
  );

  return parts.join(" ");
}

function parseBenchmarkFile(fileName: string, raw: RawBenchmarkFile): {
  readonly paramSortKey: number;
  readonly suite: BenchmarkSuiteData;
} {
  const deviceCategory = resolveDeviceCategory(raw);
  const modelMeta = parseModelMetadata(raw.config.model);

  const backends: BackendBenchmarkRow[] = raw.results
    .filter((r) => r.status === "ok" && r.runs.length > 0)
    .map((r) => {
      const notes = new Set(r.runs.map((run) => run.notes ?? "").filter(Boolean));
      const isServerTiming = notes.has("server-timings");
      const timingBadge = isServerTiming
        ? "Server timings"
        : notes.has("mmap")
          ? "mmap"
          : null;

      return {
        id: r.backend,
        label: BACKEND_LABELS[r.backend] ?? r.backend,
        isOurs: r.backend === "opengp",
        runCount: r.runs.length,
        promptTokens: summarizeTokens(r.runs.map((run) => run.prompt_tokens)),
        generatedTokens: summarizeTokens(r.runs.map((run) => run.generated_tokens)),
        prefillTps: computeStats(r.runs.map((run) => run.prefill_tps)),
        prefillMs: computeStats(r.runs.map((run) => run.prefill_ms)),
        decodeTps: computeStats(r.runs.map((run) => run.decode_tps)),
        decodeMs: computeStats(r.runs.map((run) => run.decode_ms)),
        wallMs: computeStats(r.runs.map((run) => run.wall_ms)),
        timingBadge,
        isServerTiming,
      };
    });

  const {
    takeaways,
    opengpVsLlamaPrefillPct,
    opengpVsLlamaDecodePct,
    opengpVsIkDecodePct,
    opengpVsMeshDecodePct,
  } = buildTakeaways(backends);

  const hardwareSummary: { readonly label: string; readonly value: string }[] = [];
  const firstGpu = raw.hardware_info.gpus?.[0];
  if (firstGpu) {
    hardwareSummary.push({ label: "GPU", value: shortenGpuName(firstGpu) });
  }
  if (raw.hardware_info.cpu_model) {
    const cores = raw.hardware_info.logical_cpus
      ? ` (${raw.hardware_info.logical_cpus} threads)`
      : "";
    hardwareSummary.push({
      label: "CPU",
      value: `${shortenCpuName(raw.hardware_info.cpu_model)}${cores}`,
    });
  }
  hardwareSummary.push({ label: "Model", value: modelMeta.modelFileName });
  hardwareSummary.push({
    label: "Protocol",
    value: `${raw.config.iterations} runs · ${raw.config.warmup} warmup · ${raw.config.max_tokens} max tok · ${(raw.config.kv_precision ?? "f16").toUpperCase()} KV`,
  });

  const timestampDate = raw.timestamp.slice(0, 10);
  const protocolSummary = `Context ${raw.config.ctx_size}, ${(raw.config.kv_precision ?? "f16").toUpperCase()} KV cache, prefix caching disabled, ${raw.config.iterations} measured runs after ${raw.config.warmup} warmups.`;

  return {
    paramSortKey: modelMeta.paramSortKey,
    suite: {
      id: fileName.replace(/\.json$/i, ""),
      deviceCategory,
      deviceLabel: DEVICE_LABELS[deviceCategory],
      modelDisplayName: modelMeta.modelDisplayName,
      modelFileName: modelMeta.modelFileName,
      quantization: modelMeta.quantization,
      paramLabel: modelMeta.paramLabel,
      timestampDate,
      sourceFile: `benchmark_results/${fileName}`,
      iterations: raw.config.iterations,
      warmup: raw.config.warmup,
      maxTokens: raw.config.max_tokens,
      ctxSize: raw.config.ctx_size,
      kvPrecision: (raw.config.kv_precision ?? "f16").toUpperCase(),
      iterCooldownSec: raw.config.iter_cooldown ?? 0,
      backendCooldownSec: raw.config.backend_cooldown ?? 0,
      hardwareSummary,
      protocolSummary,
      takeaways,
      backends,
      methodologyNote: buildMethodologyNote(raw, backends),
      opengpVsLlamaPrefillPct,
      opengpVsLlamaDecodePct,
      opengpVsIkDecodePct,
      opengpVsMeshDecodePct,
    },
  };
}

export async function getAllBenchmarkSuites(): Promise<readonly BenchmarkSuiteData[]> {
  "use cache";
  cacheLife("max");

  const entries = await readdir(BENCHMARKS_DIR);
  const jsonFiles = entries.filter((name) => name.endsWith(".json")).sort();

  const parsed = await Promise.all(
    jsonFiles.map(async (fileName) => {
      const filePath = path.join(BENCHMARKS_DIR, fileName);
      const rawText = await readFile(filePath, "utf8");
      const raw = JSON.parse(rawText) as RawBenchmarkFile;
      return parseBenchmarkFile(fileName, raw);
    }),
  );

  parsed.sort((a, b) => {
    const devCmp =
      DEVICE_ORDER[a.suite.deviceCategory] - DEVICE_ORDER[b.suite.deviceCategory];
    if (devCmp !== 0) return devCmp;
    if (a.paramSortKey !== b.paramSortKey) return a.paramSortKey - b.paramSortKey;
    return a.suite.modelDisplayName.localeCompare(b.suite.modelDisplayName);
  });

  return parsed.map((item) => item.suite);
}
