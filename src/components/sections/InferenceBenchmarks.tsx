"use client";

import { useState } from "react";
import {
  ChartBar,
  Cpu,
  Desktop,
  Gauge,
  Info,
  Lightning,
  SquaresFour,
  Table,
} from "@phosphor-icons/react";
import type {
  BackendBenchmarkRow,
  BenchmarkDeviceCategory,
  BenchmarkSuiteData,
  TokenCountSummary,
} from "@/lib/benchmarks";

interface InferenceBenchmarksProps {
  readonly suites: readonly BenchmarkSuiteData[];
}

type ViewMode = "explorer" | "matrix";

const numberFormatter1 = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const numberFormatter2 = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatTps(value: number): string {
  return value >= 1000 ? numberFormatter1.format(value) : numberFormatter2.format(value);
}

function formatMs(value: number): string {
  return value >= 100 ? numberFormatter1.format(value) : numberFormatter2.format(value);
}

function formatDeltaPct(pct: number | null): string {
  if (pct === null) return "N/A";
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(1)}%`;
}

function formatTokenCount(summary: TokenCountSummary): string {
  if (!summary.isVariable) return String(summary.min);
  return `${summary.min}..${summary.max} (avg ${summary.mean})`;
}

function DeviceIcon({
  category,
  selected,
}: {
  readonly category: BenchmarkDeviceCategory;
  readonly selected: boolean;
}) {
  const weight = selected ? "fill" : "regular";
  switch (category) {
    case "cuda":
      return <Lightning size={16} weight={weight} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={16} weight={weight} aria-hidden="true" />;
    case "metal":
    case "vulkan":
      return <Desktop size={16} weight={weight} aria-hidden="true" />;
  }
}

interface BarComparisonRow {
  readonly id: string;
  readonly label: string;
  readonly isOurs: boolean;
  readonly mean: number;
  readonly std: number;
  readonly ratio: number;
  readonly isLeader: boolean;
  readonly timingBadge: string | null;
  readonly isOutlierScale: boolean;
}

interface BarComparisonCardProps {
  readonly title: string;
  readonly unit: string;
  readonly icon: "decode" | "prefill";
  readonly rows: readonly BarComparisonRow[];
  readonly scaleNote: string | null;
}

function BarComparisonCard({
  title,
  unit,
  icon,
  rows,
  scaleNote,
}: BarComparisonCardProps) {
  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon === "decode" ? (
            <Gauge size={18} weight="regular" className="text-[var(--status-pass-fg)]" aria-hidden="true" />
          ) : (
            <ChartBar size={18} weight="regular" className="text-[var(--status-pass-fg)]" aria-hidden="true" />
          )}
          <h4 className="title-3 text-[var(--ink-primary)]">{title}</h4>
        </div>
        <span className="caption-4 font-mono text-[var(--ink-tertiary)]">{unit}</span>
      </div>

      <div className="mt-6 space-y-4">
        {rows.map((row) => {
          const clampedRatio = Math.max(0.05, Math.min(1, row.ratio));
          return (
            <div key={row.id} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={
                      row.isOurs
                        ? "body-4 text-[var(--ink-primary)]"
                        : "body-6 text-[var(--ink-secondary)]"
                    }
                  >
                    {row.label}
                  </span>
                  {row.isLeader ? (
                    <span className="caption-4 rounded-full border border-[var(--status-pass-border)] bg-[var(--status-pass-bg)] px-2 py-0.5 text-[var(--status-pass-fg)]">
                      Fastest
                    </span>
                  ) : null}
                  {row.timingBadge ? (
                    <span className="caption-4 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 text-[var(--ink-tertiary)]">
                      {row.timingBadge}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-baseline gap-2 font-mono tabular-nums">
                  <span
                    className={
                      row.isOurs
                        ? "body-4 text-[var(--status-pass-fg)]"
                        : "body-5 text-[var(--ink-primary)]"
                    }
                  >
                    {formatTps(row.mean)}
                  </span>
                  <span className="caption-5 text-[var(--ink-tertiary)]">
                    ±{formatTps(row.std)}
                  </span>
                </div>
              </div>

              <div
                className="h-3 w-full overflow-hidden rounded-full border border-[var(--border-hairline)] bg-[var(--surface-base)] p-0.5"
                role="presentation"
              >
                <div
                  style={{ transform: `scaleX(${clampedRatio})` }}
                  className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    row.isOurs
                      ? "bg-emerald-500"
                      : row.isOutlierScale
                        ? "bg-[var(--ink-tertiary)]/35"
                        : "bg-[var(--ink-tertiary)]/60"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {scaleNote ? (
        <p className="caption-5 mt-4 text-[var(--ink-tertiary)]">{scaleNote}</p>
      ) : null}
    </div>
  );
}

function getLeaderId(
  backends: readonly BackendBenchmarkRow[],
  selector: (row: BackendBenchmarkRow) => number,
  higherIsBetter: boolean,
  excludeServerTimings = false,
): string | undefined {
  let bestId: string | undefined;
  let bestValue: number | undefined;

  for (const row of backends) {
    if (excludeServerTimings && row.isServerTiming) continue;
    const val = selector(row);
    if (
      bestValue === undefined ||
      (higherIsBetter ? val > bestValue : val < bestValue)
    ) {
      bestValue = val;
      bestId = row.id;
    }
  }

  return bestId;
}

export function InferenceBenchmarks({ suites }: InferenceBenchmarksProps) {
  const firstSuite = suites[0];

  const deviceGroups: {
    readonly category: BenchmarkDeviceCategory;
    readonly label: string;
    readonly suites: readonly BenchmarkSuiteData[];
  }[] = [];

  for (const suite of suites) {
    const existing = deviceGroups.find((g) => g.category === suite.deviceCategory);
    if (existing) {
      (existing.suites as BenchmarkSuiteData[]).push(suite);
    } else {
      deviceGroups.push({
        category: suite.deviceCategory,
        label: suite.deviceLabel,
        suites: [suite],
      });
    }
  }

  const [viewMode, setViewMode] = useState<ViewMode>("explorer");
  const [activeDevice, setActiveDevice] = useState<BenchmarkDeviceCategory>(
    firstSuite?.deviceCategory ?? "cuda",
  );
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>(firstSuite?.id ?? "");

  if (!firstSuite) {
    return null;
  }

  const activeDeviceGroup =
    deviceGroups.find((g) => g.category === activeDevice) ?? deviceGroups[0];
  const deviceSuites = activeDeviceGroup?.suites ?? suites;
  const activeSuite =
    deviceSuites.find((s) => s.id === selectedSuiteId) ??
    deviceSuites[0] ??
    firstSuite;

  const uniqueBackends = new Set(suites.flatMap((s) => s.backends.map((b) => b.id)));
  const totalRunsPerBackend = suites.reduce((acc, s) => acc + s.iterations, 0);

  const handleSelectDevice = (category: BenchmarkDeviceCategory) => {
    setActiveDevice(category);
    const nextGroup = deviceGroups.find((g) => g.category === category);
    const nextFirst = nextGroup?.suites[0];
    if (nextFirst) {
      setSelectedSuiteId(nextFirst.id);
    }
  };

  const handleJumpToSuite = (suite: BenchmarkSuiteData) => {
    setActiveDevice(suite.deviceCategory);
    setSelectedSuiteId(suite.id);
    setViewMode("explorer");
  };

  // Decode bars scale linearly across all backends (same physical throughput regime)
  const maxDecodeTps = Math.max(...activeSuite.backends.map((b) => b.decodeTps.mean));
  const decodeLeaderId = getLeaderId(activeSuite.backends, (b) => b.decodeTps.mean, true);

  // Prefill bars: detect if a persistent server-timings outlier is >3x faster than cold eval
  const coldPrefillMax = Math.max(
    ...activeSuite.backends
      .filter((b) => !b.isServerTiming)
      .map((b) => b.prefillTps.mean),
    0,
  );
  const allPrefillMax = Math.max(...activeSuite.backends.map((b) => b.prefillTps.mean), 0);
  const hasPrefillOutlier = coldPrefillMax > 0 && allPrefillMax > coldPrefillMax * 3;
  const prefillScaleMax = hasPrefillOutlier ? coldPrefillMax : allPrefillMax;
  const prefillLeaderId = getLeaderId(
    activeSuite.backends,
    (b) => b.prefillTps.mean,
    true,
    hasPrefillOutlier,
  );
  const wallLeaderId = getLeaderId(activeSuite.backends, (b) => b.wallMs.mean, false, true);

  const decodeRows: BarComparisonRow[] = activeSuite.backends.map((b) => ({
    id: b.id,
    label: b.label,
    isOurs: b.isOurs,
    mean: b.decodeTps.mean,
    std: b.decodeTps.std,
    ratio: maxDecodeTps > 0 ? b.decodeTps.mean / maxDecodeTps : 0,
    isLeader: b.id === decodeLeaderId,
    timingBadge: b.timingBadge,
    isOutlierScale: false,
  }));

  const prefillRows: BarComparisonRow[] = activeSuite.backends.map((b) => {
    const isOutlier = hasPrefillOutlier && b.isServerTiming;
    return {
      id: b.id,
      label: b.label,
      isOurs: b.isOurs,
      mean: b.prefillTps.mean,
      std: b.prefillTps.std,
      ratio: isOutlier
        ? 1
        : prefillScaleMax > 0
          ? b.prefillTps.mean / prefillScaleMax
          : 0,
      isLeader: b.id === prefillLeaderId,
      timingBadge: b.timingBadge,
      isOutlierScale: isOutlier,
    };
  });

  return (
    <section
      aria-labelledby="inference-benchmarks-heading"
      className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl"
    >
      {/* Top Header + View Mode Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="caption-3 inline-flex items-center gap-2 rounded-full border border-[var(--status-pass-border)] bg-[var(--status-pass-bg)] px-3 py-1 text-[var(--status-pass-fg)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-signal)]" />
              Verified benchmarks
            </span>
            <span className="caption-4 font-mono text-[var(--ink-tertiary)] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-1">
              {suites.length} suites · {uniqueBackends.size} backends · {totalRunsPerBackend} runs
            </span>
          </div>
          <h3 id="inference-benchmarks-heading" className="heading-5 text-[var(--ink-primary)]">
            Inference backend benchmarks
          </h3>
          <p className="body-6 text-[var(--ink-secondary)]">
            Scalable single node evaluation across GPU and CPU testbeds comparing OpenGP against llama.cpp, ik_llama.cpp, and mesh_llm.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div
          role="tablist"
          aria-label="Benchmark view mode"
          className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "explorer"}
            onClick={() => setViewMode("explorer")}
            className={`button-sm inline-flex items-center gap-2 rounded-xl px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
              viewMode === "explorer"
                ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-sm"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)]"
            }`}
          >
            <SquaresFour size={16} weight={viewMode === "explorer" ? "fill" : "regular"} aria-hidden="true" />
            <span>Suite explorer</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "matrix"}
            onClick={() => setViewMode("matrix")}
            className={`button-sm inline-flex items-center gap-2 rounded-xl px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
              viewMode === "matrix"
                ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-sm"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)]"
            }`}
          >
            <Table size={16} weight={viewMode === "matrix" ? "fill" : "regular"} aria-hidden="true" />
            <span>All suites matrix</span>
          </button>
        </div>
      </div>

      {viewMode === "matrix" ? (
        /* Cross-Suite Executive Matrix */
        <div className="mt-6 space-y-4">
          <p className="caption-2 text-[var(--ink-secondary)]">
            Overview of OpenGP performance across every recorded hardware and model suite. Select any row to inspect full per backend charts and latency distributions.
          </p>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-base)]/60">
                    <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                      Model
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                      Device
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                      Runs
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                      OpenGP prefill
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                      vs llama.cpp
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                      OpenGP decode
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                      vs llama.cpp
                    </th>
                    <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                      vs mesh_llm
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)] font-mono tabular-nums">
                  {suites.map((suite) => {
                    const og = suite.backends.find((b) => b.isOurs);
                    return (
                      <tr
                        key={suite.id}
                        onClick={() => handleJumpToSuite(suite)}
                        className="cursor-pointer transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--surface-card)]"
                      >
                        <th scope="row" className="px-4 py-3 font-sans">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="body-4 text-[var(--ink-primary)]">
                              {suite.modelDisplayName}
                            </span>
                            <span className="caption-5 font-mono rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 text-[var(--ink-tertiary)]">
                              {suite.quantization}
                            </span>
                          </div>
                        </th>
                        <td className="caption-3 font-sans px-4 py-3 text-[var(--ink-secondary)]">
                          {suite.deviceLabel}
                        </td>
                        <td className="caption-2 px-4 py-3 text-right text-[var(--ink-tertiary)]">
                          {suite.iterations}
                        </td>
                        <td className="caption-2 px-4 py-3 text-right text-[var(--ink-primary)]">
                          {og ? `${formatTps(og.prefillTps.mean)} tok/s` : "N/A"}
                        </td>
                        <td
                          className={`caption-2 px-4 py-3 text-right font-semibold ${
                            (suite.opengpVsLlamaPrefillPct ?? 0) >= 0
                              ? "text-[var(--status-pass-fg)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatDeltaPct(suite.opengpVsLlamaPrefillPct)}
                        </td>
                        <td className="caption-2 px-4 py-3 text-right text-[var(--status-pass-fg)] font-semibold">
                          {og ? `${formatTps(og.decodeTps.mean)} tok/s` : "N/A"}
                        </td>
                        <td
                          className={`caption-2 px-4 py-3 text-right ${
                            (suite.opengpVsLlamaDecodePct ?? -100) >= 0
                              ? "text-[var(--status-pass-fg)] font-semibold"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatDeltaPct(suite.opengpVsLlamaDecodePct)}
                        </td>
                        <td
                          className={`caption-2 px-4 py-3 text-right ${
                            (suite.opengpVsMeshDecodePct ?? -100) >= 0
                              ? "text-[var(--status-pass-fg)] font-semibold"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatDeltaPct(suite.opengpVsMeshDecodePct)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Two-Level Scalable Suite Explorer */
        <div className="mt-6 space-y-6">
          {/* Level 1: Device Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Hardware device category"
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
            >
              {deviceGroups.map((group) => {
                const selected = group.category === activeSuite.deviceCategory;
                return (
                  <button
                    key={group.category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectDevice(group.category)}
                    className={`button-sm inline-flex items-center gap-2 rounded-xl px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                      selected
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-sm"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)]"
                    }`}
                  >
                    <DeviceIcon category={group.category} selected={selected} />
                    <span>{group.label}</span>
                    <span
                      className={`caption-5 font-mono rounded-full px-2 py-0.5 ${
                        selected
                          ? "bg-black/15 text-[var(--btn-primary-fg)]"
                          : "bg-[var(--surface-card)] text-[var(--ink-tertiary)]"
                      }`}
                    >
                      {group.suites.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
              Recorded {activeSuite.timestampDate}
            </span>
          </div>

          {/* Level 2: Scalable Model Selector Cards */}
          <div
            role="tablist"
            aria-label={`Models benchmarked on ${activeSuite.deviceLabel}`}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {deviceSuites.map((suite) => {
              const selected = suite.id === activeSuite.id;
              const og = suite.backends.find((b) => b.isOurs);
              return (
                <button
                  key={suite.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`benchmark-panel-${suite.id}`}
                  onClick={() => setSelectedSuiteId(suite.id)}
                  className={`flex flex-col items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                    selected
                      ? "border-[var(--status-pass-border)] bg-[var(--status-pass-bg)]"
                      : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-card)]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="title-4 text-[var(--ink-primary)]">
                      {suite.modelDisplayName}
                    </span>
                    <span className="caption-5 font-mono rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 text-[var(--ink-tertiary)]">
                      {suite.quantization}
                    </span>
                  </div>

                  {og ? (
                    <div className="flex w-full flex-wrap items-baseline justify-between gap-2 font-mono tabular-nums">
                      <span className="caption-3 text-[var(--status-pass-fg)]">
                        {formatTps(og.decodeTps.mean)} tok/s decode
                      </span>
                      <span className="caption-5 text-[var(--ink-tertiary)]">
                        {formatTps(og.prefillTps.mean)} prefill · {suite.iterations} runs
                      </span>
                    </div>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Active Suite Detail Panel */}
          <div id={`benchmark-panel-${activeSuite.id}`} role="tabpanel" className="space-y-6">
            {/* Hardware & Protocol Strip */}
            <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeSuite.hardwareSummary.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="caption-4 text-[var(--ink-tertiary)]">{item.label}</dt>
                  <dd className="caption-3 font-mono text-[var(--ink-primary)]">{item.value}</dd>
                </div>
              ))}
            </dl>

            {/* Key Takeaways */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {activeSuite.takeaways.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--status-pass-border)]"
                >
                  <p className="heading-5 font-mono tabular-nums text-[var(--status-pass-fg)]">
                    {item.value}
                  </p>
                  <p className="title-4 mt-2 text-[var(--ink-primary)]">{item.label}</p>
                  <p className="caption-2 mt-1 text-[var(--ink-secondary)]">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Visual Throughput Comparison Bars */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <BarComparisonCard
                title="Decode throughput"
                unit="tok/s · higher is better"
                icon="decode"
                rows={decodeRows}
                scaleNote={null}
              />
              <BarComparisonCard
                title="Prefill throughput"
                unit="tok/s · higher is better"
                icon="prefill"
                rows={prefillRows}
                scaleNote={
                  hasPrefillOutlier
                    ? "Cold evaluation bars are scaled to the fastest cold eval backend; mesh_llm server timings are shown at full bar width."
                    : null
                }
              />
            </div>

            {/* Detailed Metrics Table */}
            <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-base)]/60">
                      <th scope="col" className="caption-3 px-4 py-3 text-[var(--ink-primary)]">
                        Backend
                      </th>
                      <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                        Prefill (tok/s)
                      </th>
                      <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                        Prefill (ms)
                      </th>
                      <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                        Decode (tok/s)
                      </th>
                      <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                        Decode (ms)
                      </th>
                      <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                        Wall time (ms)
                      </th>
                      <th scope="col" className="caption-3 px-4 py-3 text-right text-[var(--ink-primary)]">
                        Tokens (in / out)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] font-mono tabular-nums">
                    {activeSuite.backends.map((row) => (
                      <tr
                        key={row.id}
                        className={
                          row.isOurs
                            ? "bg-emerald-500/[0.07]"
                            : "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--surface-card)]"
                        }
                      >
                        <th scope="row" className="px-4 py-3 font-sans">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={
                                row.isOurs
                                  ? "body-4 text-[var(--status-pass-fg)]"
                                  : "body-5 text-[var(--ink-primary)]"
                              }
                            >
                              {row.label}
                            </span>
                            {row.timingBadge ? (
                              <span className="caption-5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2 py-0.5 text-[var(--ink-tertiary)]">
                                {row.timingBadge}
                              </span>
                            ) : null}
                          </div>
                        </th>
                        <td
                          className={`caption-2 px-4 py-3 text-right ${
                            row.id === prefillLeaderId
                              ? "text-[var(--ink-primary)] font-semibold"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatTps(row.prefillTps.mean)}
                          <span className="caption-5 ml-1 text-[var(--ink-tertiary)]">
                            ±{formatTps(row.prefillTps.std)}
                          </span>
                        </td>
                        <td className="caption-2 px-4 py-3 text-right text-[var(--ink-secondary)]">
                          {formatMs(row.prefillMs.mean)}
                        </td>
                        <td
                          className={`caption-2 px-4 py-3 text-right ${
                            row.id === decodeLeaderId
                              ? "text-[var(--status-pass-fg)] font-semibold"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatTps(row.decodeTps.mean)}
                          <span className="caption-5 ml-1 text-[var(--ink-tertiary)]">
                            ±{formatTps(row.decodeTps.std)}
                          </span>
                        </td>
                        <td className="caption-2 px-4 py-3 text-right text-[var(--ink-secondary)]">
                          {formatMs(row.decodeMs.mean)}
                        </td>
                        <td
                          className={`caption-2 px-4 py-3 text-right ${
                            row.id === wallLeaderId
                              ? "text-[var(--ink-primary)] font-semibold"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatMs(row.wallMs.mean)}
                        </td>
                        <td className="caption-4 px-4 py-3 text-right text-[var(--ink-tertiary)]">
                          {formatTokenCount(row.promptTokens)} / {formatTokenCount(row.generatedTokens)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Methodology Footnote */}
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
              <Info
                size={18}
                weight="regular"
                className="mt-0.5 shrink-0 text-[var(--ink-tertiary)]"
                aria-hidden="true"
              />
              <p className="caption-2 text-[var(--ink-secondary)]">
                {activeSuite.methodologyNote}{" "}
                <span className="font-mono text-[var(--ink-tertiary)]">
                  ({activeSuite.sourceFile})
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
