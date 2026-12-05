"use client";

import { useState } from "react";
import { ChartBar, Cpu, Gauge, Info, Lightning } from "@phosphor-icons/react";
import {
  INFERENCE_BENCHMARK_SUITES,
  type BackendBenchmarkRow,
  type BenchmarkSuiteId,
} from "@/data/benchmarks";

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

interface BarComparisonCardProps {
  readonly title: string;
  readonly unit: string;
  readonly icon: "decode" | "prefill";
  readonly rows: readonly {
    readonly id: string;
    readonly label: string;
    readonly isOurs: boolean;
    readonly mean: number;
    readonly std: number;
    readonly ratio: number;
    readonly isLeader: boolean;
    readonly timingBadge: string | null;
  }[];
}

function BarComparisonCard({ title, unit, icon, rows }: BarComparisonCardProps) {
  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6">
      <div className="flex items-center justify-between gap-3">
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
          const clampedRatio = Math.max(0.04, Math.min(1, row.ratio));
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
                  {row.isLeader && !row.timingBadge ? (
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
                    row.isOurs ? "bg-emerald-500" : "bg-[var(--ink-tertiary)]/55"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getLeaderId(
  backends: readonly BackendBenchmarkRow[],
  selector: (row: BackendBenchmarkRow) => number,
  higherIsBetter: boolean,
): string | undefined {
  let bestId: string | undefined;
  let bestValue: number | undefined;

  for (const row of backends) {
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

export function InferenceBenchmarks() {
  const [suiteId, setSuiteId] = useState<BenchmarkSuiteId>("cuda");
  const activeSuite =
    INFERENCE_BENCHMARK_SUITES.find((suite) => suite.id === suiteId) ??
    INFERENCE_BENCHMARK_SUITES[0];

  const maxDecodeTps = Math.max(...activeSuite.backends.map((b) => b.decodeTps.mean));
  const maxPrefillTps = Math.max(...activeSuite.backends.map((b) => b.prefillTps.mean));

  const decodeLeaderId = getLeaderId(activeSuite.backends, (b) => b.decodeTps.mean, true);
  const prefillLeaderId = getLeaderId(activeSuite.backends, (b) => b.prefillTps.mean, true);
  const wallLeaderId = getLeaderId(activeSuite.backends, (b) => b.wallMs.mean, false);

  const decodeRows = activeSuite.backends.map((b) => ({
    id: b.id,
    label: b.label,
    isOurs: b.isOurs,
    mean: b.decodeTps.mean,
    std: b.decodeTps.std,
    ratio: maxDecodeTps > 0 ? b.decodeTps.mean / maxDecodeTps : 0,
    isLeader: b.id === decodeLeaderId,
    timingBadge: b.timingBadge,
  }));

  const prefillRows = activeSuite.backends.map((b) => ({
    id: b.id,
    label: b.label,
    isOurs: b.isOurs,
    mean: b.prefillTps.mean,
    std: b.prefillTps.std,
    ratio: maxPrefillTps > 0 ? b.prefillTps.mean / maxPrefillTps : 0,
    isLeader: b.id === prefillLeaderId,
    timingBadge: b.timingBadge,
  }));

  return (
    <section
      aria-labelledby="inference-benchmarks-heading"
      className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 backdrop-blur-xl shadow-xl"
    >
      {/* Header & Suite Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="caption-3 inline-flex items-center gap-2 rounded-full border border-[var(--status-pass-border)] bg-[var(--status-pass-bg)] px-3 py-1 text-[var(--status-pass-fg)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-signal)]" />
              Verified benchmarks
            </span>
            <span className="caption-4 font-mono text-[var(--ink-tertiary)] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-1">
              {activeSuite.timestamp}
            </span>
          </div>
          <h3 id="inference-benchmarks-heading" className="heading-5 text-[var(--ink-primary)]">
            Inference backend comparison
          </h3>
          <p className="body-6 text-[var(--ink-secondary)]">
            Single node prefill, decode, and wall time benchmarks comparing OpenGP against llama.cpp and mesh_llm. {activeSuite.protocolSummary}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Hardware benchmark suite"
          className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
        >
          {INFERENCE_BENCHMARK_SUITES.map((suite) => {
            const selected = suite.id === activeSuite.id;
            return (
              <button
                key={suite.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`benchmark-panel-${suite.id}`}
                onClick={() => setSuiteId(suite.id)}
                className={`button-sm inline-flex items-center gap-2 rounded-xl px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                  selected
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-sm"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)]"
                }`}
              >
                {suite.id === "cuda" ? (
                  <Lightning size={16} weight={selected ? "fill" : "regular"} aria-hidden="true" />
                ) : (
                  <Cpu size={16} weight={selected ? "fill" : "regular"} aria-hidden="true" />
                )}
                <span>{suite.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Suite Panel */}
      <div id={`benchmark-panel-${activeSuite.id}`} role="tabpanel" className="mt-6 space-y-6">
        {/* Hardware & Testbed Strip */}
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
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-emerald-500/30"
            >
              <p className="heading-5 font-mono tabular-nums text-[var(--status-pass-fg)]">{item.value}</p>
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
          />
          <BarComparisonCard
            title="Prefill throughput"
            unit="tok/s · higher is better"
            icon="prefill"
            rows={prefillRows}
          />
        </div>

        {/* Detailed Metrics Table */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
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
                      {row.promptTokens} / {row.generatedTokens}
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
    </section>
  );
}
