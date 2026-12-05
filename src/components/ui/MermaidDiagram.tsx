"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowsOutSimple, Code, Copy, Check, X } from "@phosphor-icons/react";
import { useTheme, type ThemeMode } from "@/lib/theme";

type RenderState =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly svg: string }
  | { readonly status: "error"; readonly message: string };

interface MermaidDiagramProps {
  readonly code: string;
  readonly title: string;
  readonly caption?: string;
  readonly figureLabel?: string;
  readonly sourcePath?: string;
  readonly eager?: boolean;
}

const LIGHT_THEME_VARS = {
  primaryColor: "#ffffff",
  primaryTextColor: "#0b0f19",
  primaryBorderColor: "#1d4ed8",
  lineColor: "#4b5563",
  secondaryColor: "#f6f7f9",
  tertiaryColor: "#eff6ff",
  clusterBkg: "#f6f7f9",
  clusterBorder: "#d1d5db",
  edgeLabelBackground: "#ffffff",
  fontSize: "13px",
  xyChart: {
    backgroundColor: "#ffffff",
    titleColor: "#0b0f19",
    xAxisLabelColor: "#4b5563",
    yAxisLabelColor: "#4b5563",
    xAxisTitleColor: "#0b0f19",
    yAxisTitleColor: "#0b0f19",
    xAxisLineColor: "#d1d5db",
    yAxisLineColor: "#d1d5db",
    plotColorPalette: "#1d4ed8, #b91c1c, #15803d",
  },
} as const;

const DARK_THEME_VARS = {
  primaryColor: "#111827",
  primaryTextColor: "#f8fafc",
  primaryBorderColor: "#10b981",
  lineColor: "#94a3b8",
  secondaryColor: "#0b111a",
  tertiaryColor: "#1e293b",
  clusterBkg: "#080d14",
  clusterBorder: "#1e293b",
  edgeLabelBackground: "#0b111a",
  fontSize: "13px",
  xyChart: {
    backgroundColor: "#0b111a",
    titleColor: "#f8fafc",
    xAxisLabelColor: "#94a3b8",
    yAxisLabelColor: "#94a3b8",
    xAxisTitleColor: "#f8fafc",
    yAxisTitleColor: "#f8fafc",
    xAxisLineColor: "#1e293b",
    yAxisLineColor: "#1e293b",
    plotColorPalette: "#10b981, #06b6d4, #f87171",
  },
} as const;

let lastThemeApplied: ThemeMode | null = null;
let renderQueue: Promise<unknown> = Promise.resolve();

function renderMermaidSvg(id: string, code: string, theme: ThemeMode): Promise<string> {
  const task = renderQueue.then(async () => {
    const mermaidModule = await import("mermaid");
    const mermaid = mermaidModule.default;

    if (lastThemeApplied !== theme) {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
        themeVariables: theme === "dark" ? DARK_THEME_VARS : LIGHT_THEME_VARS,
        flowchart: {
          htmlLabels: true,
          curve: "basis",
          padding: 16,
          nodeSpacing: 36,
          rankSpacing: 44,
        },
      });
      lastThemeApplied = theme;
    }

    const { svg } = await mermaid.render(id, code);
    return svg;
  });

  renderQueue = task.catch(() => undefined);
  return task;
}

export function MermaidDiagram({
  code,
  title,
  caption,
  figureLabel,
  sourcePath,
  eager = false,
}: MermaidDiagramProps) {
  const rawId = useId();
  const safeId = `mmd-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const figureRef = useRef<HTMLElement | null>(null);
  const theme = useTheme();
  const [shouldRender, setShouldRender] = useState(eager);
  const [renderState, setRenderState] = useState<RenderState>({ status: "loading" });
  const [showSource, setShowSource] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (shouldRender) return;
    const node = figureRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender]);

  useEffect(() => {
    if (!shouldRender) return;
    let cancelled = false;

    renderMermaidSvg(`${safeId}-${theme}-${Date.now()}`, code, theme)
      .then((svg) => {
        if (!cancelled) {
          setRenderState({ status: "ready", svg });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          const message =
            error instanceof Error ? error.message : "Unable to render diagram.";
          setRenderState({ status: "error", message });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [code, safeId, shouldRender, theme]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure
      ref={figureRef}
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <div className="flex items-center gap-2">
          {figureLabel ? (
            <span className="caption-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[var(--ink-secondary)]">
              {figureLabel}
            </span>
          ) : null}
          <span className="title-4 text-[var(--ink-primary)]">{title}</span>
        </div>

        <div className="flex items-center gap-1">
          {sourcePath ? (
            <span className="caption-5 hidden font-mono text-[var(--ink-tertiary)] sm:mr-2 sm:inline-block">
              {sourcePath}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => setShowSource((prev) => !prev)}
            className="caption-3 interactive-surface inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-base)] px-2.5 py-1 text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
          >
            <Code size={14} weight="regular" aria-hidden="true" />
            <span>{showSource ? "Diagram" : "Source"}</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            disabled={renderState.status !== "ready"}
            aria-label={`Expand ${title}`}
            className="caption-3 interactive-surface inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-base)] px-2.5 py-1 text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] disabled:opacity-40"
          >
            <ArrowsOutSimple size={14} weight="regular" aria-hidden="true" />
            <span className="hidden sm:inline">Expand</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4 md:p-6">
        {showSource ? (
          <div className="relative">
            <button
              type="button"
              onClick={handleCopy}
              className="caption-3 interactive-surface absolute right-0 top-0 inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-base)] px-2.5 py-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              {copied ? (
                <>
                  <Check size={14} weight="bold" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} weight="regular" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <pre className="caption-2 overflow-x-auto pr-20 font-mono text-[var(--ink-primary)]">
              <code>{code}</code>
            </pre>
          </div>
        ) : renderState.status === "loading" ? (
          <div
            role="status"
            aria-label={`Loading ${title}`}
            className="flex min-h-[220px] flex-col justify-center gap-3 p-4"
          >
            <div className="h-4 w-1/3 animate-pulse rounded bg-[var(--surface-muted)]" />
            <div className="grid grid-cols-3 gap-4">
              <div className="h-24 animate-pulse rounded-lg bg-[var(--surface-muted)]" />
              <div className="h-24 animate-pulse rounded-lg bg-[var(--surface-muted)]" />
              <div className="h-24 animate-pulse rounded-lg bg-[var(--surface-muted)]" />
            </div>
            <div className="h-3 w-1/2 animate-pulse rounded bg-[var(--surface-muted)]" />
          </div>
        ) : renderState.status === "error" ? (
          <div
            role="alert"
            className="rounded-lg border border-[var(--status-fail-border)] bg-[var(--status-fail-bg)] p-4"
          >
            <p className="body-4 text-[var(--status-fail-fg)]">
              Diagram render failed. Inspect the Mermaid source file to fix syntax.
            </p>
            <p className="caption-2 mt-1 font-mono text-[var(--ink-secondary)]">
              {renderState.message}
            </p>
          </div>
        ) : (
          <div
            role="img"
            aria-label={title}
            className="mermaid-host min-h-[200px]"
            dangerouslySetInnerHTML={{ __html: renderState.svg }}
          />
        )}
      </div>

      {caption ? (
        <figcaption className="caption-2 px-3 pb-2 pt-3 text-[var(--ink-secondary)]">
          {caption}
        </figcaption>
      ) : null}

      {expanded && renderState.status === "ready" ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-6xl overflow-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-4"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-3">
              <div>
                <p className="title-3 text-[var(--ink-primary)]">{title}</p>
                {caption ? (
                  <p className="caption-2 mt-0.5 text-[var(--ink-secondary)]">{caption}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close expanded diagram"
                className="interactive-surface flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
              >
                <X size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
            <div
              className="mermaid-host rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6"
              dangerouslySetInnerHTML={{ __html: renderState.svg }}
            />
          </div>
        </div>
      ) : null}
    </figure>
  );
}
