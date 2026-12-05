'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="group relative flex w-full max-w-xl items-center gap-3 rounded-xl border border-fd-border bg-fd-card/80 py-2.5 pr-2.5 pl-4 font-mono text-sm shadow-sm backdrop-blur">
      <span className="select-none text-fd-muted-foreground">$</span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-left">{command}</code>
      <button
        type="button"
        aria-label={copied ? 'Copied' : 'Copy install command'}
        onClick={async () => {
          await navigator.clipboard.writeText(command);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-fd-border bg-fd-background px-2.5 py-1.5 font-sans text-xs font-medium text-fd-muted-foreground transition hover:text-fd-foreground"
      >
        {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
