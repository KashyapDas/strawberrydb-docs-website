import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { SUMMARY_ROWS } from '../data/docsData';

export function QuickSummaryPage() {
  const [query, setQuery] = useState('');

  const filtered = SUMMARY_ROWS.filter(
    (row) =>
      row.method.toLowerCase().includes(query.toLowerCase()) ||
      row.requiredParams.toLowerCase().includes(query.toLowerCase()) ||
      row.optionalParams.toLowerCase().includes(query.toLowerCase()) ||
      row.defaultReturn.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <Badge variant="seed">Section 6 · Cheat Sheet</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Quick Parameter Summary
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
          At-a-glance reference for every StrawberryDB method, required vs. optional parameters, and
          default return values.
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter methods or parameters..."
          className="w-full rounded-xl border border-obsidian-700 bg-obsidian-900 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-zinc-500 focus:border-berry-500 focus:outline-none"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-obsidian-700 bg-obsidian-850/90 text-xs uppercase tracking-wider text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-semibold">Method</th>
              <th className="px-4 py-3 font-semibold">Required Parameters</th>
              <th className="px-4 py-3 font-semibold">Optional Parameters</th>
              <th className="px-4 py-3 font-semibold">Default Return</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian-800/80">
            {filtered.map((row) => (
              <tr key={row.method} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3.5 font-mono text-xs font-semibold text-berry-300">
                  <Link
                    to={
                      row.methodId === 'connect'
                        ? '/docs/connect'
                        : row.methodId === 'mongoToPostgres' || row.methodId === 'postgresToMongoose'
                        ? `/docs/connectors#${row.methodId}`
                        : `/docs/api#${row.methodId}`
                    }
                    className="hover:underline"
                  >
                    {row.method}
                  </Link>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-zinc-200">
                  {row.requiredParams}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-zinc-400">
                  {row.optionalParams}
                </td>
                <td className="px-4 py-3.5 text-xs text-leaf-300">{row.defaultReturn}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-zinc-500">
                  No methods match "{query}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-obsidian-800 pt-6">
        <Link
          to="/docs/connectors"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Database Connectors
        </Link>
        <Link
          to="/playground"
          className="inline-flex items-center gap-2 rounded-xl bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf-500"
        >
          Launch Playground
        </Link>
      </div>
    </div>
  );
}
