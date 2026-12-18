import { ArrowLeftRight, GitBranch, KeyRound, ShieldCheck, Trash2, Zap } from 'lucide-react';
import { useGsapReveal } from '../../hooks/useGsapReveal';

const FEATURES = [
  {
    icon: Zap,
    title: 'Proxy-Powered DX',
    description:
      'Access any table or collection directly as a property on strawberry — e.g. strawberry.users.selectRecord().',
    accent: 'text-berry-400 bg-berry-500/10 border-berry-500/25',
  },
  {
    icon: ArrowLeftRight,
    title: 'SQL ↔ NoSQL Switching',
    description:
      'Swap between PostgreSQL and MongoDB just by changing the URI prefix passed to connectSandBox(url).',
    accent: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
  },
  {
    icon: KeyRound,
    title: 'Managed _id Primary Keys',
    description:
      'Automatically creates ObjectId in MongoDB and UUID PRIMARY KEY in PostgreSQL. Blocks manual _id or id overrides.',
    accent: 'text-seed-400 bg-seed-500/10 border-seed-500/25',
  },
  {
    icon: GitBranch,
    title: 'Unified Relations',
    description:
      'createRelation() adds ObjectId refs in MongoDB and UUID FOREIGN KEY constraints with ON DELETE CASCADE in PostgreSQL.',
    accent: 'text-leaf-400 bg-leaf-500/10 border-leaf-500/25',
  },
  {
    icon: Trash2,
    title: 'Cascade Deletions',
    description:
      'deleteRecord() cleans up dependent child rows via SQL cascade or recursive reference traversal in MongoDB.',
    accent: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
  },
  {
    icon: ShieldCheck,
    title: 'Pipe Database Connectors',
    description:
      'mongoToPostgres() and postgresToMongoose() automate schema translation, optional data migration, and auto-close connections.',
    accent: 'text-violet-400 bg-violet-500/10 border-violet-500/25',
  },
];

export function FeatureBento() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section ref={ref} className="mx-auto w-full min-w-0 max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div data-reveal className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-berry-400">
          Core Capabilities
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Built for developers who value simplicity
        </h2>
      </div>

      <div className="mt-10 grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.title}
              data-reveal
              className="group min-w-0 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/70 p-5 transition sm:p-6 hover:-translate-y-1 hover:border-berry-500/40"
            >
              <div className={`inline-flex rounded-xl border p-2.5 ${feat.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {feat.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
