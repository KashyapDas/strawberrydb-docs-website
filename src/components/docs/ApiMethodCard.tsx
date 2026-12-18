import { useState } from 'react';
import type { ApiMethodDoc } from '../../types/docs';
import { Badge } from '../common/Badge';
import { CodeBlock } from '../common/CodeBlock';
import { CalloutBox } from './CalloutBox';
import { ParameterTable } from './ParameterTable';

interface ApiMethodCardProps {
  method: ApiMethodDoc;
}

export function ApiMethodCard({ method }: ApiMethodCardProps) {
  const [returnTrue, setReturnTrue] = useState(false);
  const [codeTab, setCodeTab] = useState<'unified' | 'postgres' | 'mongo'>('unified');

  const activeUnified =
    method.supportsReturnValueToggle && returnTrue && method.exampleReturnTrue
      ? method.exampleReturnTrue
      : method.exampleBasic;

  return (
    <article
      id={method.id}
      className="scroll-mt-24 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/65 p-5 shadow-panel sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Badge variant="berry">{method.section}</Badge>
          <h3 className="font-display text-2xl font-bold text-white">{method.name}</h3>
        </div>

        {method.supportsReturnValueToggle && (
          <div className="inline-flex items-center gap-1 rounded-lg border border-obsidian-700 bg-obsidian-950 p-1">
            <button
              type="button"
              onClick={() => setReturnTrue(false)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                !returnTrue ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              returnValue: false
            </button>
            <button
              type="button"
              onClick={() => setReturnTrue(true)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                returnTrue ? 'bg-leaf-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              returnValue: true
            </button>
          </div>
        )}
      </div>

      <code className="mt-4 block overflow-x-auto rounded-xl border border-obsidian-700/70 bg-obsidian-950 px-4 py-3 font-mono text-xs text-leaf-300 sm:text-[13px]">
        {method.signature}
      </code>

      <p className="mt-4 text-sm leading-relaxed text-zinc-300">{method.summary}</p>

      <div className="mt-5">
        <ParameterTable parameters={method.parameters} />
      </div>

      {method.warningTitle && method.warningBody && (
        <div className="mt-5">
          <CalloutBox variant="warning" title={method.warningTitle}>
            {method.warningBody}
          </CalloutBox>
        </div>
      )}

      {/* Code view switcher */}
      <div className="mt-6">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-obsidian-700 bg-obsidian-950 p-0.5">
            {([
              { id: 'unified', label: 'StrawberryDB' },
              { id: 'postgres', label: 'PostgreSQL Output' },
              { id: 'mongo', label: 'MongoDB Output' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCodeTab(t.id)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                  codeTab === t.id
                    ? 'bg-obsidian-800 text-white shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-zinc-400">
            Returns: <span className="text-zinc-200">{method.returnSummary}</span>
          </span>
        </div>

        {codeTab === 'unified' && (
          <CodeBlock code={activeUnified} label={`${method.id}.js`} accent="berry" />
        )}
        {codeTab === 'postgres' && (
          <CodeBlock code={method.postgresPreview} label="postgresql.sql" accent="sql" />
        )}
        {codeTab === 'mongo' && (
          <CodeBlock code={method.mongoPreview} label="mongoose.js" accent="mongo" />
        )}
      </div>
    </article>
  );
}
