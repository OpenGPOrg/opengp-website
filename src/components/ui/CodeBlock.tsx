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
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-base)] p-2">
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="caption-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[var(--ink-secondary)]">
            {language}
          </span>
          <span className="title-4 text-[var(--ink-primary)]">{title}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="caption-3 interactive-surface inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-base)] px-2.5 py-1 text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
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
      </div>
      <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
        <pre className="caption-2 font-mono leading-6 text-[var(--ink-primary)]">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
