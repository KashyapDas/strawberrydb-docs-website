import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, Copy, Github, Package, Play } from 'lucide-react';
import { StrawberryLogo } from '../common/StrawberryLogo';
import { Badge } from '../common/Badge';
import { LINKS } from '../../data/links';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, stagger: 0.09, clearProps: 'transform' }
      ).fromTo(
        '.hero-emblem',
        { scale: 0.85, opacity: 0, rotate: -8 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.85, ease: 'back.out(1.4)' },
        '-=0.55'
      );

      gsap.to('.hero-orb-1', {
        y: -26,
        x: 18,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.hero-orb-2', {
        y: 22,
        x: -16,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.installCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section ref={heroRef} className="relative overflow-hidden border-b border-obsidian-800/80">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="hero-orb-1 pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-berry-600/20 blur-[120px]" />
      <div className="hero-orb-2 pointer-events-none absolute right-10 top-24 h-80 w-80 rounded-full bg-leaf-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div>
            <div className="hero-stagger flex flex-wrap items-center gap-2.5">
              <Badge variant="berry">
                <StrawberryLogo size={14} />
                Open Source · Hybrid ORM / ODM
              </Badge>
              <Badge variant="sql">PostgreSQL (pg.Pool)</Badge>
              <Badge variant="mongo">MongoDB (mongoose)</Badge>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              One clean Proxy API for{' '}
              <span className="gradient-text-berry">PostgreSQL &amp; MongoDB</span>
            </h1>

            <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              StrawberryDB unifies schemas, relational links, CRUD operations, and cascade deletes
              behind a single JavaScript/TypeScript Proxy — so you can switch between SQL and NoSQL
              backends without rewriting your application logic.
            </p>

            {/* Install command pill */}
            <div className="hero-stagger mt-7 flex w-full min-w-0 max-w-full items-center gap-3 rounded-xl sm:inline-flex sm:w-auto border border-obsidian-700 bg-obsidian-900/90 px-4 py-2.5 shadow-panel">
              <span className="select-none font-mono text-xs text-leaf-400">$</span>
              <code className="min-w-0 flex-1 truncate font-mono text-xs text-zinc-100 sm:text-sm">{LINKS.installCmd}</code>
              <button
                type="button"
                onClick={copyInstall}
                className="ml-1 inline-flex items-center gap-1 rounded-lg border border-obsidian-600 bg-obsidian-800 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-berry-500/60 hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-leaf-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {/* CTAs */}
            <div className="hero-stagger mt-7 flex flex-wrap gap-3">
              <Link
                to="/docs"
                className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-6 py-3 text-sm font-semibold text-white shadow-berry-glow transition hover:-translate-y-0.5 hover:bg-berry-500"
              >
                Read Documentation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/playground"
                className="inline-flex items-center gap-2 rounded-xl border border-obsidian-600 bg-obsidian-850 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:-translate-y-0.5 hover:border-leaf-500/60"
              >
                <Play className="h-4 w-4 text-leaf-400" />
                Interactive Playground
              </Link>
              <a
                href={LINKS.npm}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-obsidian-700 bg-obsidian-900/70 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-berry-500/50 hover:text-white"
              >
                <Package className="h-4 w-4 text-berry-400" />
                npm
              </a>
              <a
                href={LINKS.githubRepo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-obsidian-700 bg-obsidian-900/70 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right visual emblem */}
          <div className="hero-emblem flex min-w-0 items-center justify-center">
            <div className="gradient-border-berry relative flex w-full max-w-sm flex-col items-center rounded-3xl bg-obsidian-900/80 p-8 text-center shadow-berry-glow">
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_30%,rgba(244,63,94,0.18),transparent_65%)]" />
              <div className="relative animate-float-slow">
                <StrawberryLogo size={136} withGlow />
              </div>
              <div className="relative mt-6 w-full rounded-xl border border-obsidian-700/90 bg-obsidian-950/90 p-3.5 text-left font-mono text-xs leading-relaxed">
                <div className="mb-1.5 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-berry-500" />
                  <span className="h-2 w-2 rounded-full bg-seed-400" />
                  <span className="h-2 w-2 rounded-full bg-leaf-400" />
                  <span className="ml-2 text-[10px] text-zinc-500">proxy.js</span>
                </div>
                <p className="text-zinc-400">
                  <span className="text-berry-300">await</span> strawberry.
                  <span className="text-seed-300">users</span>.
                  <span className="text-leaf-300">insertRecord</span>({'{'}
                </p>
                <p className="pl-3 text-zinc-200">
                  name: <span className="text-emerald-300">"Kashyap"</span>,
                </p>
                <p className="pl-3 text-zinc-200">
                  age: <span className="text-sky-300">24</span>
                </p>
                <p className="text-zinc-400">{'});'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
