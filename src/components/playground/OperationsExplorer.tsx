import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  PLAYGROUND_OPERATIONS,
  buildOperationSnippets,
  type OperationKey,
} from '../../data/playgroundTemplates';
import { CodeBlock } from '../common/CodeBlock';
import { Badge } from '../common/Badge';

export function OperationsExplorer() {
  const [selectedOp, setSelectedOp] = useState<OperationKey>('createSchema');
  const [entityName, setEntityName] = useState('users');
  const [returnTrue, setReturnTrue] = useState(false);
  const [withCondition, setWithCondition] = useState(true);
  const outputRef = useRef<HTMLDivElement | null>(null);

  const meta = PLAYGROUND_OPERATIONS.find((o) => o.key === selectedOp)!;
  const snippets = buildOperationSnippets(selectedOp, entityName, returnTrue, withCondition);

  useEffect(() => {
    const el = outputRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.4, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }, el);
    return () => ctx.revert();
  }, [selectedOp, returnTrue, withCondition]);

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
      <div className="min-w-0 space-y-2 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60 p-3">
        <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          Select API Method
        </p>
        {PLAYGROUND_OPERATIONS.map((op) => {
          const active = op.key === selectedOp;
          return (
            <button
              key={op.key}
              type="button"
              onClick={() => setSelectedOp(op.key)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                active
                  ? 'border border-berry-500/40 bg-berry-500/15 text-white'
                  : 'border border-transparent text-zinc-300 hover:bg-obsidian-800'
              }`}
            >
              <span className="font-mono text-xs font-medium">{op.label}</span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400">
                {op.badge}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60 p-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="berry">{meta.badge}</Badge>
              <h3 className="font-display text-lg font-semibold text-white">{meta.label}</h3>
            </div>
            <p className="mt-1 text-xs text-zinc-400">{meta.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedOp !== 'connectSandBox' && (
              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <span>Table / Collection:</span>
                <input
                  type="text"
                  value={entityName}
                  onChange={(e) => setEntityName(e.target.value)}
                  className="w-28 rounded-lg border border-obsidian-600 bg-obsidian-950 px-2.5 py-1.5 font-mono text-xs text-white focus:border-berry-500 focus:outline-none"
                  placeholder="users"
                />
              </label>
            )}

            {meta.supportsReturnValue && (
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-obsidian-700 bg-obsidian-950 px-3 py-1.5 text-xs text-zinc-200">
                <input
                  type="checkbox"
                  checked={returnTrue}
                  onChange={(e) => setReturnTrue(e.target.checked)}
                  className="accent-berry-500"
                />
                returnValue: true
              </label>
            )}

            {meta.supportsOptionalCondition && (
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-obsidian-700 bg-obsidian-950 px-3 py-1.5 text-xs text-zinc-200">
                <input
                  type="checkbox"
                  checked={withCondition}
                  onChange={(e) => setWithCondition(e.target.checked)}
                  className="accent-leaf-500"
                />
                Include condition
              </label>
            )}
          </div>
        </div>

        <div ref={outputRef} className="space-y-4">
          <CodeBlock code={snippets.unified} label="Unified StrawberryDB API" accent="berry" />
          <div className="grid min-w-0 gap-4 xl:grid-cols-2">
            <CodeBlock code={snippets.postgres} label="PostgreSQL (pg.Pool)" accent="sql" />
            <CodeBlock code={snippets.mongo} label="MongoDB (mongoose)" accent="mongo" />
          </div>
        </div>
      </div>
    </div>
  );
}
