import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  label?: string;
  language?: string;
  accent?: 'berry' | 'sql' | 'mongo' | 'neutral';
  compact?: boolean;
}

const DOT_COLOR = {
  berry: 'bg-berry-500',
  sql: 'bg-sky-400',
  mongo: 'bg-emerald-400',
  neutral: 'bg-zinc-500',
};

export function CodeBlock({
  code,
  label,
  language = 'js',
  accent = 'berry',
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-obsidian-700/80 bg-[#0d0911] shadow-panel">
      <div className="flex min-w-0 items-center justify-between gap-3 border-b border-obsidian-700/70 bg-obsidian-850/90 px-3 py-2 sm:px-3.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`h-2 w-2 shrink-0 rounded-full ${DOT_COLOR[accent]}`} />
          <span className="truncate font-mono text-xs font-medium text-zinc-300">
            {label ?? language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-obsidian-600/80 bg-obsidian-800 px-2 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-berry-500/60 hover:text-white"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-leaf-400" />
              <span className="text-leaf-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre
        className={`code-scroll w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain font-mono text-[12px] leading-relaxed text-zinc-200 sm:text-[13px] ${
          compact ? 'p-3.5' : 'p-3.5 sm:p-4 md:p-5'
        }`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
