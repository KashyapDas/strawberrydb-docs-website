import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { ApiMethodCard } from '../components/docs/ApiMethodCard';
import { API_METHODS } from '../data/docsData';

export function ApiReferencePage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="berry">Section 4 · Proxy Methods</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          API Reference
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
          All 6 database methods exposed via the <code>strawberry</code> Proxy object. Toggle{' '}
          <code>returnValue</code> or compare unified calls against PostgreSQL SQL and MongoDB
          Mongoose translations inside each card.
        </p>

        {/* Jump pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {API_METHODS.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="rounded-lg border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-berry-500/50 hover:text-berry-200"
            >
              {m.name}
            </a>
          ))}
        </div>
      </div>

      <div className="space-y-7">
        {API_METHODS.map((method) => (
          <ApiMethodCard key={method.id} method={method} />
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-obsidian-800 pt-6">
        <Link
          to="/docs/types"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Data Types &amp; Fields
        </Link>
        <Link
          to="/docs/connectors"
          className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-berry-500"
        >
          Next: Database Connectors
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
