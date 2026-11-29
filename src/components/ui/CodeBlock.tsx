"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

interface CodeBlockProps {
  readonly title: string;
  readonly language: string;
  readonly code: string;
}

export function CodeBlock({ title, language, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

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
    <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-card)] backdrop-blur-xl shadow-xl overflow-hidden">
      {/* Terminal Header */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3.5 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="caption-3 rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-emerald-400 font-semibold">
            {language}
          </span>
          <span className="title-4 font-mono text-xs text-[var(--ink-secondary)]">{title}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Code snippet copied" : "Copy code snippet"}
          className="caption-3 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] hover:bg-white/10 px-3 py-1.5 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-all"
        >
          {copied ? (
            <>
              <Check size={14} weight="bold" className="text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400 font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy size={14} weight="regular" aria-hidden="true" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <div className="overflow-x-auto p-5 bg-[#05080e]/90 font-mono text-xs leading-relaxed text-slate-200">
        <pre className="selection:bg-emerald-500/30">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
