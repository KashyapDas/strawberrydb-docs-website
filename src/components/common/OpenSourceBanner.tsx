import { ArrowUpRight, GitPullRequest, Github, Linkedin, Package } from 'lucide-react';
import { LINKS } from '../../data/links';
import { StrawberryLogo } from './StrawberryLogo';
import { useGsapReveal } from '../../hooks/useGsapReveal';

export function OpenSourceBanner() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section ref={ref} className="mx-auto w-full min-w-0 max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div
        data-reveal
        className="gradient-border-berry relative min-w-0 overflow-hidden rounded-3xl bg-gradient-to-br from-obsidian-850 via-[#1b0f1b] to-obsidian-900 p-5 shadow-berry-glow sm:p-10 lg:p-12"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-berry-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-leaf-500/10 blur-3xl" />

        <div className="relative z-10 grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-leaf-500/30 bg-leaf-500/10 px-3 py-1 text-xs font-medium text-leaf-300">
              <GitPullRequest className="h-3.5 w-3.5" />
              Open Source &amp; Open for Collaboration
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Want to work with me or contribute to{' '}
              <span className="gradient-text-berry">StrawberryDB</span>?
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
              StrawberryDB is completely open-source! Whether you want to report an edge case,
              submit a pull request, improve SQL/NoSQL dialect parity, or collaborate on exciting
              full-stack and database tooling projects with me, I would love to connect. Reach out
              directly on LinkedIn or jump straight into the repository on GitHub.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-berry-600/25 transition hover:-translate-y-0.5 hover:bg-berry-500"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={LINKS.githubRepo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-obsidian-600 bg-obsidian-800 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:-translate-y-0.5 hover:border-berry-500/60"
              >
                <Github className="h-4 w-4" />
                Contribute on GitHub
              </a>

              <a
                href={LINKS.npm}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-obsidian-700 bg-obsidian-900/70 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-leaf-500/50 hover:text-white"
              >
                <Package className="h-4 w-4 text-berry-400" />
                npm Package
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-obsidian-700/80 bg-obsidian-950/60 p-6 text-center">
            <StrawberryLogo size={76} withGlow className="animate-float-slow" />
            <p className="mt-4 font-display text-lg font-semibold text-white">
              {LINKS.authorName}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Creator &amp; Maintainer · Open-Source Developer
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={LINKS.githubProfile}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-obsidian-700 bg-obsidian-850 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                @kashyapdas
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-berry-500/30 bg-berry-500/10 px-3 py-1.5 text-xs font-medium text-berry-300 transition hover:bg-berry-500/20"
              >
                Message on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
