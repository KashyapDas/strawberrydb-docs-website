import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Database, Layers, Sparkles } from 'lucide-react';
import { StrawberryLogo } from '../common/StrawberryLogo';
import { useGsapReveal } from '../../hooks/useGsapReveal';

type TargetEngine = 'both' | 'postgres' | 'mongo';

export function ProxyArchitecture() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const [engine, setEngine] = useState<TargetEngine>('both');
  const pulseRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = pulseRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.flow-node',
        { scale: 0.96 },
        { scale: 1, duration: 0.35, stagger: 0.05, ease: 'power2.out' }
      );
    }, el);

    return () => ctx.revert();
  }, [engine]);

  return (
    <section ref={sectionRef} className="mx-auto w-full min-w-0 max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-berry-400">
            How It Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Interactive Proxy Architecture
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            StrawberryDB intercepts property access on the <code className="text-berry-300">strawberry</code>{' '}
            Proxy object and forwards your table or collection name straight into{' '}
            <code className="text-zinc-200">strawberryCore</code>.
          </p>
        </div>

        <div className="flex w-fit max-w-full flex-wrap rounded-xl border border-obsidian-700 bg-obsidian-900 p-1">
          {([
            { id: 'both', label: 'Dual View' },
            { id: 'postgres', label: 'PostgreSQL' },
            { id: 'mongo', label: 'MongoDB' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setEngine(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                engine === tab.id
                  ? 'bg-berry-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={pulseRef}
        data-reveal
        className="mt-10 min-w-0 rounded-3xl border border-obsidian-700/80 bg-obsidian-900/60 p-3 shadow-panel sm:p-6 lg:p-10"
      >
        <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Step 1 */}
          <div className="flow-node min-w-0 rounded-2xl border border-berry-500/35 bg-obsidian-950 p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <StrawberryLogo size={24} />
              <span className="text-xs font-semibold uppercase tracking-wider text-berry-300">
                Developer Call
              </span>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200">
{`strawberry.users
  .createSchema(...)`}
            </pre>
            <p className="mt-3 text-xs text-zinc-400">
              No need to pass <code className="text-zinc-200">"users"</code> as the first argument.
            </p>
          </div>

          <div className="flex justify-center text-berry-400">
            <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
          </div>

          {/* Step 2 */}
          <div className="flow-node gradient-border-berry min-w-0 rounded-2xl bg-obsidian-950 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-seed-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-seed-300">
                JS Proxy → strawberryCore
              </span>
            </div>
            <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-200">
              Intercepts <span className="text-berry-300">"users"</span> → forwards as{' '}
              <span className="text-leaf-300">schemaName</span> /{' '}
              <span className="text-leaf-300">table1</span>
            </p>
            <p className="mt-3 text-xs text-zinc-400">
              Pipe migrations via <code className="text-zinc-200">mongoToPostgres()</code> &amp;{' '}
              <code className="text-zinc-200">postgresToMongoose()</code>.
            </p>
          </div>

          <div className="flex justify-center text-leaf-400">
            <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
          </div>

          {/* Step 3 */}
          <div className="space-y-4">
            <div
              className={`flow-node rounded-2xl border p-4 transition duration-300 ${
                engine === 'mongo'
                  ? 'border-obsidian-800 bg-obsidian-950/30 opacity-35'
                  : 'border-sky-500/40 bg-sky-500/5 opacity-100'
              }`}
            >
              <div className="flex items-center gap-2 text-sky-300">
                <Database className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  PostgreSQL (pg.Pool)
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-zinc-300">
                CREATE TABLE IF NOT EXISTS "users" (_id UUID PRIMARY KEY, ...)
              </p>
            </div>

            <div
              className={`flow-node rounded-2xl border p-4 transition duration-300 ${
                engine === 'postgres'
                  ? 'border-obsidian-800 bg-obsidian-950/30 opacity-35'
                  : 'border-emerald-500/40 bg-emerald-500/5 opacity-100'
              }`}
            >
              <div className="flex items-center gap-2 text-emerald-300">
                <Layers className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  MongoDB (mongoose)
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-zinc-300">
                mongoose.model("users", new Schema({'{ ... }'}))
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
