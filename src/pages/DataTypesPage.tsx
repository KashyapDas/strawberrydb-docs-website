import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { CalloutBox } from '../components/docs/CalloutBox';
import { DATA_TYPES, FIELD_CONFIG_ROWS } from '../data/docsData';

export function DataTypesPage() {
  const [filter, setFilter] = useState<'all' | 'required' | 'pgIgnored'>('all');

  const filteredProps = FIELD_CONFIG_ROWS.filter((row) => {
    if (filter === 'required') return row.required.toLowerCase().startsWith('required');
    if (filter === 'pgIgnored') return Boolean(row.pgIgnored);
    return true;
  });

  return (
    <div className="space-y-9">
      <div>
        <Badge variant="leaf">Section 3 · Schema Types</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Supported Data Types &amp; Field Properties
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
          When defining a schema with <code>createSchema()</code>, every field must specify a{' '}
          <code>type</code> from the 7 supported StrawberryDB types.
        </p>
      </div>

      <CalloutBox variant="warning" title="Reserved Field Names: _id and id">
        Reserved field names <code>_id</code> and <code>id</code> cannot be defined manually.
        StrawberryDB automatically manages <code>_id</code> as an <code>ObjectId</code> in MongoDB
        and a <code>UUID PRIMARY KEY</code> in PostgreSQL.
      </CalloutBox>

      <div>
        <h2 className="mb-3 font-display text-xl font-semibold text-white">
          The 7 Supported Types
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-obsidian-700 bg-obsidian-850/90 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-semibold">Strawberry Type</th>
                <th className="px-4 py-3 font-semibold">MongoDB (Mongoose)</th>
                <th className="px-4 py-3 font-semibold">PostgreSQL Column Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-800/80">
              {DATA_TYPES.map((dt) => (
                <tr key={dt.type} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-berry-300">
                    "{dt.type}"
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-emerald-300">
                    {dt.mongoose}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-sky-300">
                    {dt.postgres}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-white">
            Field Configuration Object (strawberryField)
          </h2>
          <div className="inline-flex rounded-lg border border-obsidian-700 bg-obsidian-950 p-1">
            {([
              { id: 'all', label: 'All (8)' },
              { id: 'required', label: 'Required' },
              { id: 'pgIgnored', label: 'Ignored in PG DDL' },
            ] as const).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  filter === btn.id ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-obsidian-700 bg-obsidian-850/90 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-semibold">Property</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Required</th>
                <th className="px-4 py-3 font-semibold">Effect on MongoDB &amp; PostgreSQL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-800/80">
              {filteredProps.map((prop) => (
                <tr key={prop.property} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-berry-300">
                    {prop.property}
                    {prop.pgIgnored && (
                      <span className="ml-2 rounded bg-seed-500/15 px-1.5 py-0.5 text-[10px] font-medium text-seed-300">
                        Mongo only
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-sky-300">{prop.type}</td>
                  <td className="px-4 py-3.5 text-xs text-zinc-300">{prop.required}</td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-zinc-300">
                    {prop.effect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-obsidian-800 pt-6">
        <Link
          to="/docs/connect"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Connecting
        </Link>
        <Link
          to="/docs/api"
          className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-berry-500"
        >
          Next: API Reference
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
