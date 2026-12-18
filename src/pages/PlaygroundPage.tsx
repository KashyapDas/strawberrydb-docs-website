import { useState } from 'react';
import { ArrowLeftRight, Code2, Hammer } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { OperationsExplorer } from '../components/playground/OperationsExplorer';
import { SchemaBuilder } from '../components/playground/SchemaBuilder';
import { ConnectorSimulator } from '../components/playground/ConnectorSimulator';

type PlaygroundMode = 'operations' | 'schema' | 'connectors';

export function PlaygroundPage() {
  const [mode, setMode] = useState<PlaygroundMode>('operations');

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 flex min-w-0 flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <Badge variant="leaf">Interactive Studio</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Dual-Engine Translator Playground
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Inspect how StrawberryDB translates unified Proxy calls into PostgreSQL SQL and
            MongoDB Mongoose code, build a live custom schema, or simulate pipe migrations with{' '}
            <code>mongoToPostgres()</code> and <code>postgresToMongoose()</code>.
          </p>
        </div>

        <div className="flex w-full max-w-full flex-wrap rounded-xl border border-obsidian-700 bg-obsidian-900 p-1 lg:w-fit">
          <button
            type="button"
            onClick={() => setMode('operations')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              mode === 'operations' ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Code2 className="h-4 w-4" />
            API Operations
          </button>
          <button
            type="button"
            onClick={() => setMode('schema')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              mode === 'schema' ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Hammer className="h-4 w-4" />
            Schema Builder
          </button>
          <button
            type="button"
            onClick={() => setMode('connectors')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              mode === 'connectors' ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ArrowLeftRight className="h-4 w-4" />
            Pipe Connectors
          </button>
        </div>
      </div>

      {mode === 'operations' && <OperationsExplorer />}
      {mode === 'schema' && <SchemaBuilder />}
      {mode === 'connectors' && <ConnectorSimulator />}
    </div>
  );
}
