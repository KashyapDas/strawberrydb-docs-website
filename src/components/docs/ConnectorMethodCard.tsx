import { useMemo, useState } from 'react';
import { ArrowRight, Database, Layers } from 'lucide-react';
import type { ConnectorMethodDoc } from '../../types/docs';
import { Badge } from '../common/Badge';
import { CodeBlock } from '../common/CodeBlock';
import { CalloutBox } from './CalloutBox';
import { ParameterTable } from './ParameterTable';

interface ConnectorMethodCardProps {
  method: ConnectorMethodDoc;
}

export function ConnectorMethodCard({ method }: ConnectorMethodCardProps) {
  const [migrateData, setMigrateData] = useState(true);
  const [specificOnly, setSpecificOnly] = useState(method.id === 'postgresToMongoose');

  const isMongoSource = method.sourceEngine === 'MongoDB';

  const codeSnippet = useMemo(() => {
    const filterArg = specificOnly
      ? JSON.stringify(method.sampleFilterItems)
      : '[]';
    const filterComment = specificOnly
      ? `Specific ${method.filterParamName} (or [] for all)`
      : isMongoSource
      ? 'Empty array — migrate all MongoDB collections'
      : 'Empty array — migrate all PostgreSQL tables';
    const dbComment = isMongoSource
      ? 'Source MongoDB database name'
      : 'Target MongoDB database name';
    const migrateComment = migrateData
      ? 'true — migrate both schema and data'
      : 'false — migrate schema/models only';

    return `const result = await ${method.id}(
  "${method.exampleSourceUrl}",
  "${method.exampleDestUrl}",
  ${filterArg}, // ${filterComment}
  "${method.exampleDbName}", // ${dbComment}
  ${migrateData} // ${migrateComment}
);`;
  }, [method, migrateData, specificOnly, isMongoSource]);

  return (
    <article
      id={method.id}
      className="scroll-mt-24 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/65 p-5 shadow-panel sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="berry">{method.section}</Badge>
          <h3 className="font-display text-2xl font-bold text-white">{method.name}</h3>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-obsidian-700 bg-obsidian-950 px-3 py-1.5 text-xs font-medium">
          <span
            className={`inline-flex items-center gap-1 ${
              isMongoSource ? 'text-emerald-300' : 'text-sky-300'
            }`}
          >
            {isMongoSource ? <Layers className="h-3.5 w-3.5" /> : <Database className="h-3.5 w-3.5" />}
            {method.sourceEngine}
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-berry-400" />
          <span
            className={`inline-flex items-center gap-1 ${
              isMongoSource ? 'text-sky-300' : 'text-emerald-300'
            }`}
          >
            {isMongoSource ? <Database className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
            {method.destinationEngine}
          </span>
        </div>
      </div>

      <code className="mt-4 block overflow-x-auto rounded-xl border border-obsidian-700/70 bg-obsidian-950 px-4 py-3 font-mono text-xs text-leaf-300 sm:text-[13px]">
        {method.signature}
      </code>

      <p className="mt-4 text-sm leading-relaxed text-zinc-300">{method.summary}</p>

      <div className="mt-5">
        <ParameterTable parameters={method.parameters} />
      </div>

      {method.calloutTitle && method.calloutBody && (
        <div className="mt-5">
          <CalloutBox
            variant={method.id === 'mongoToPostgres' ? 'warning' : 'info'}
            title={method.calloutTitle}
          >
            {method.calloutBody}
          </CalloutBox>
        </div>
      )}

      {/* Return shape pills */}
      <div className="mt-5 rounded-xl border border-obsidian-700/70 bg-obsidian-950/75 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
          Return Object Keys
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {method.returnKeys.map((key) => (
            <span
              key={key}
              className="rounded-lg border border-berry-500/25 bg-berry-500/10 px-2.5 py-1 font-mono text-xs text-berry-200"
            >
              {key}
            </span>
          ))}
        </div>
        {method.defaultReturnStatus && method.completedReturnStatus && (
          <p className="mt-2.5 text-xs text-zinc-400">
            Status mode:{' '}
            <code className="text-seed-300">
              "{migrateData ? method.completedReturnStatus : method.defaultReturnStatus}"
            </code>
          </p>
        )}
      </div>

      {/* Interactive example controls */}
      <div className="mt-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-obsidian-700 bg-obsidian-950 p-1">
              <button
                type="button"
                onClick={() => setSpecificOnly(false)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  !specificOnly ? 'bg-obsidian-800 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                All {method.filterParamName} ([])
              </button>
              <button
                type="button"
                onClick={() => setSpecificOnly(true)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  specificOnly ? 'bg-obsidian-800 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Selected {method.filterParamName}
              </button>
            </div>

            <div className="inline-flex rounded-lg border border-obsidian-700 bg-obsidian-950 p-1">
              <button
                type="button"
                onClick={() => setMigrateData(false)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  !migrateData ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                migrateData: false
              </button>
              <button
                type="button"
                onClick={() => setMigrateData(true)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  migrateData ? 'bg-leaf-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                migrateData: true
              </button>
            </div>
          </div>

          <span className="text-xs text-zinc-400">
            {migrateData ? method.migrateDataNote : method.schemaOnlyNote}
          </span>
        </div>

        <CodeBlock
          code={codeSnippet}
          label={`${method.id}.js`}
          accent={isMongoSource ? 'sql' : 'mongo'}
        />
      </div>
    </article>
  );
}
