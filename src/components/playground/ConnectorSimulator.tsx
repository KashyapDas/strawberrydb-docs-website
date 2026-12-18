import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Database, Layers } from 'lucide-react';
import type { ConnectorDirection } from '../../types/docs';
import { CodeBlock } from '../common/CodeBlock';
import { Badge } from '../common/Badge';

export function ConnectorSimulator() {
  const [direction, setDirection] = useState<ConnectorDirection>('mongoToPostgres');
  const [dbName, setDbName] = useState('Paytm');
  const [filterMode, setFilterMode] = useState<'all' | 'custom'>('all');
  const [customList, setCustomList] = useState('users, account');
  const [migrateData, setMigrateData] = useState(true);
  const outputRef = useRef<HTMLDivElement | null>(null);

  const isMongoToPg = direction === 'mongoToPostgres';

  useEffect(() => {
    const el = outputRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.45, y: 8 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
      );
    }, el);
    return () => ctx.revert();
  }, [direction, filterMode, migrateData]);

  const parsedItems = useMemo(() => {
    if (filterMode === 'all') return [];
    return customList
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }, [filterMode, customList]);

  const effectiveDb = dbName.trim() || 'test';

  const { code, returnPreview } = useMemo(() => {
    const listLiteral = parsedItems.length > 0 ? JSON.stringify(parsedItems) : '[]';
    const srcUrl = isMongoToPg
      ? 'mongodb+srv://user:password@cluster.mongodb.net/'
      : 'postgresql://user:password@host/dbname?sslmode=require';
    const dstUrl = isMongoToPg
      ? 'postgresql://user:password@host/dbname?sslmode=require'
      : 'mongodb+srv://user:password@cluster.mongodb.net/';

    const filterComment =
      parsedItems.length === 0
        ? isMongoToPg
          ? 'Empty array — migrate all MongoDB collections'
          : 'Empty array — migrate all PostgreSQL tables'
        : isMongoToPg
        ? 'Specific MongoDB collections only'
        : 'Specific PostgreSQL tables only';

    const dbComment = isMongoToPg
      ? 'Source MongoDB database name'
      : 'Target MongoDB database name';

    const snippet = `const { ${direction} } = require("strawberrydb");

const result = await ${direction}(
  "${srcUrl}",
  "${dstUrl}",
  ${listLiteral}, // ${filterComment}
  "${effectiveDb}", // ${dbComment}
  ${migrateData} // ${migrateData ? 'migrate both schema and data' : 'schema/models only'}
);`;

    const previewTables = parsedItems.length > 0 ? parsedItems : ['users', 'account'];

    const previewObj = isMongoToPg
      ? {
          success: true,
          database: effectiveDb,
          tables: previewTables,
          dataMigrated: migrateData,
          skippedCollections: [],
          migrationResults: previewTables.map((name) => ({
            collection: name,
            status: migrateData ? 'completed' : 'schema_created',
          })),
        }
      : {
          success: true,
          database: effectiveDb,
          tables: previewTables,
          dataMigrated: migrateData,
          migrationResults: previewTables.map((name) => ({
            table: name,
            status: migrateData ? 'completed' : 'model_created',
          })),
          models: previewTables.reduce<Record<string, string>>((acc, name) => {
            acc[name] = `[Mongoose Model: ${name}]`;
            return acc;
          }, {}),
        };

    return {
      code: snippet,
      returnPreview: `// Illustrative return shape
${JSON.stringify(previewObj, null, 2)}`,
    };
  }, [direction, isMongoToPg, parsedItems, effectiveDb, migrateData]);

  return (
    <div className="min-w-0 space-y-6">
      <div className="min-w-0 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60 p-4 sm:p-5">
        {/* Direction Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-obsidian-800 pb-4">
          <div className="flex max-w-full flex-wrap rounded-xl border border-obsidian-700 bg-obsidian-950 p-1">
            <button
              type="button"
              onClick={() => setDirection('mongoToPostgres')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                isMongoToPg ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              MongoDB → PostgreSQL
            </button>
            <button
              type="button"
              onClick={() => setDirection('postgresToMongoose')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                !isMongoToPg ? 'bg-berry-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              PostgreSQL → MongoDB
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-zinc-300">
            <Badge variant={isMongoToPg ? 'sql' : 'mongo'}>
              {isMongoToPg ? 'mongoToPostgres()' : 'postgresToMongoose()'}
            </Badge>
            <span className="hidden text-zinc-500 sm:inline">Auto-closes connections</span>
          </div>
        </div>

        {/* Configuration Controls */}
        <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-3">
          <label className="space-y-1.5 text-xs text-zinc-300">
            <span className="font-medium">
              databaseName{' '}
              <span className="text-zinc-500">(default: "test")</span>
            </span>
            <input
              type="text"
              value={dbName}
              onChange={(e) => setDbName(e.target.value)}
              placeholder="test"
              className="w-full rounded-lg border border-obsidian-600 bg-obsidian-950 px-3 py-2 font-mono text-xs text-white focus:border-berry-500 focus:outline-none"
            />
          </label>

          <div className="space-y-1.5 text-xs text-zinc-300">
            <span className="font-medium">
              {isMongoToPg ? 'collections' : 'tables'} scope
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`flex-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                  filterMode === 'all'
                    ? 'border-berry-500/50 bg-berry-500/15 text-berry-200'
                    : 'border-obsidian-700 bg-obsidian-950 text-zinc-400 hover:text-white'
                }`}
              >
                All ([])
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('custom')}
                className={`flex-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                  filterMode === 'custom'
                    ? 'border-berry-500/50 bg-berry-500/15 text-berry-200'
                    : 'border-obsidian-700 bg-obsidian-950 text-zinc-400 hover:text-white'
                }`}
              >
                Select List
              </button>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-zinc-300">
            <span className="font-medium">migrateData flag</span>
            <button
              type="button"
              onClick={() => setMigrateData((prev) => !prev)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                migrateData
                  ? 'border-leaf-500/50 bg-leaf-500/15 text-leaf-200'
                  : 'border-seed-500/40 bg-seed-500/10 text-seed-200'
              }`}
            >
              <span>{migrateData ? 'true (Schema + Data)' : 'false (Schema / Models Only)'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {filterMode === 'custom' && (
          <div className="mt-4">
            <label className="space-y-1.5 text-xs text-zinc-300">
              <span className="font-medium">
                Comma-separated {isMongoToPg ? 'collection' : 'table'} names
              </span>
              <input
                type="text"
                value={customList}
                onChange={(e) => setCustomList(e.target.value)}
                placeholder="users, account"
                className="w-full rounded-lg border border-obsidian-600 bg-obsidian-950 px-3 py-2 font-mono text-xs text-white focus:border-berry-500 focus:outline-none"
              />
            </label>
          </div>
        )}
      </div>

      <div ref={outputRef} className="grid min-w-0 gap-4 xl:grid-cols-2">
        <CodeBlock
          code={code}
          label={`${direction}.js`}
          accent={isMongoToPg ? 'sql' : 'mongo'}
        />
        <CodeBlock
          code={returnPreview}
          label="Return Summary Shape (JSON)"
          accent="berry"
        />
      </div>
    </div>
  );
}
