import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { CalloutBox } from '../components/docs/CalloutBox';
import { ConnectorMethodCard } from '../components/docs/ConnectorMethodCard';
import { CONNECTOR_IMPORT_EXAMPLE, CONNECTOR_METHODS } from '../data/docsData';

export function ConnectorsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="leaf">Section 5 · Pipe Migration</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Database Connectors (Schema &amp; Data Migration)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
          Database Connectors let you link two databases through a unified pipe workflow, automating
          both schema translation and optional record migration between{' '}
          <strong className="text-white">MongoDB</strong> and{' '}
          <strong className="text-white">PostgreSQL</strong>.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {CONNECTOR_METHODS.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="rounded-lg border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-leaf-500/50 hover:text-leaf-200"
            >
              {c.name}
            </a>
          ))}
          <Link
            to="/playground"
            className="inline-flex items-center gap-1.5 rounded-lg border border-berry-500/35 bg-berry-500/10 px-3 py-1.5 text-xs font-medium text-berry-200 transition hover:bg-berry-500/20"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try in Pipe Simulator
          </Link>
        </div>
      </div>

      <CalloutBox variant="info" title="Automatic Connection Lifecycle">
        Both connector functions manage their own source and destination connections and
        automatically close them when the migration finishes.
      </CalloutBox>

      <div className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-white">Importing Connectors</h2>
        <CodeBlock code={CONNECTOR_IMPORT_EXAMPLE} label="connectors.js" accent="berry" compact />
      </div>

      <div className="space-y-7">
        {CONNECTOR_METHODS.map((method) => (
          <ConnectorMethodCard key={method.id} method={method} />
        ))}
      </div>

      {/* Side-by-side comparison */}
      <div>
        <h2 className="mb-3 font-display text-xl font-semibold text-white">
          Connector Comparison
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-obsidian-700 bg-obsidian-850/90 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold text-sky-300">mongoToPostgres()</th>
                <th className="px-4 py-3 font-semibold text-emerald-300">postgresToMongoose()</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-800/80 text-xs text-zinc-300">
              <tr className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-semibold text-zinc-200">Direction</td>
                <td className="px-4 py-3">MongoDB → PostgreSQL</td>
                <td className="px-4 py-3">PostgreSQL → MongoDB</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-semibold text-zinc-200">Filter Parameter</td>
                <td className="px-4 py-3 font-mono text-berry-300">collections? (default: [])</td>
                <td className="px-4 py-3 font-mono text-berry-300">tables? (default: [])</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-semibold text-zinc-200">databaseName Role</td>
                <td className="px-4 py-3">Source MongoDB DB (default: "test")</td>
                <td className="px-4 py-3">Target MongoDB DB (default: "test")</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-semibold text-zinc-200">Schema Inference</td>
                <td className="px-4 py-3">Inspects existing documents (skips empty collections)</td>
                <td className="px-4 py-3">Reads PostgreSQL table metadata</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-semibold text-zinc-200">Unique Return Field</td>
                <td className="px-4 py-3 font-mono text-seed-300">skippedCollections</td>
                <td className="px-4 py-3 font-mono text-leaf-300">models</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-obsidian-800 pt-6">
        <Link
          to="/docs/api"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          API Reference
        </Link>
        <Link
          to="/docs/summary"
          className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-berry-500"
        >
          Next: Quick Parameter Summary
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
