import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { CalloutBox } from '../components/docs/CalloutBox';
import { ParameterTable } from '../components/docs/ParameterTable';
import { CONNECTION_EXAMPLES } from '../data/docsData';

export function ConnectionPage() {
  const [tab, setTab] = useState<'postgres' | 'mongo' | 'proxy'>('postgres');

  return (
    <div className="space-y-8">
      <div>
        <Badge variant="sql">Section 2 · Connection</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Connecting to a Database
        </h1>
        <code className="mt-4 block overflow-x-auto rounded-xl border border-obsidian-700 bg-obsidian-950 px-4 py-3 font-mono text-sm text-leaf-300">
          await connectSandBox(url: string)
        </code>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          Establishes a connection to either MongoDB or PostgreSQL based on the connection string
          prefix. This method can also be called as <code>strawberry.connectSandBox(url)</code>.
        </p>
      </div>

      <CalloutBox variant="warning" title="Call & Await First">
        You must call and <code>await connectSandBox(url)</code> before executing any schema or
        record operations.
      </CalloutBox>

      <div>
        <h2 className="mb-3 font-display text-xl font-semibold text-white">Parameters</h2>
        <ParameterTable
          parameters={[
            {
              name: 'url',
              type: 'string',
              required: 'Required',
              details:
                'Connection URI for PostgreSQL (postgresql://...) or MongoDB (mongodb+srv://... or mongodb://...).',
            },
          ]}
        />
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold text-white">Connection Examples</h2>
          <div className="inline-flex rounded-lg border border-obsidian-700 bg-obsidian-950 p-1">
            {([
              { id: 'postgres', label: 'PostgreSQL' },
              { id: 'mongo', label: 'MongoDB' },
              { id: 'proxy', label: 'Via Proxy' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                  tab === item.id ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'postgres' && (
          <CodeBlock code={CONNECTION_EXAMPLES.postgres} label="postgres-connect.js" accent="sql" />
        )}
        {tab === 'mongo' && (
          <CodeBlock code={CONNECTION_EXAMPLES.mongo} label="mongo-connect.js" accent="mongo" />
        )}
        {tab === 'proxy' && (
          <CodeBlock code={CONNECTION_EXAMPLES.proxy} label="proxy-connect.js" accent="berry" />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-obsidian-800 pt-6">
        <Link
          to="/docs"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Overview &amp; Proxy
        </Link>
        <Link
          to="/docs/types"
          className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-berry-500"
        >
          Next: Data Types &amp; Fields
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
