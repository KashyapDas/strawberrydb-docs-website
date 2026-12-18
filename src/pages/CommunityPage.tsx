import { ArrowUpRight, GitFork, GitPullRequest, Github, Linkedin, MessageSquare, Package } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { StrawberryLogo } from '../components/common/StrawberryLogo';
import { CodeBlock } from '../components/common/CodeBlock';
import { LINKS } from '../data/links';
import { useGsapReveal } from '../hooks/useGsapReveal';

const STEPS = [
  {
    icon: GitFork,
    title: '1. Fork & Clone',
    body: 'Fork KashyapDas/StrawberryDB on GitHub, clone it locally, and create a descriptive feature branch.',
  },
  {
    icon: GitPullRequest,
    title: '2. Build & Test',
    body: 'Ensure changes keep behavior consistent across PostgreSQL (pg.Pool) and MongoDB (mongoose) backends.',
  },
  {
    icon: MessageSquare,
    title: '3. Open a PR or Connect',
    body: 'Submit your pull request or message Kashyap directly on LinkedIn to discuss ideas and roadmap goals.',
  },
];

export function CommunityPage() {
  const ref = useGsapReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="mx-auto w-full min-w-0 max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div data-reveal className="text-center">
        <div className="mb-4 flex justify-center">
          <StrawberryLogo size={64} withGlow className="animate-float-slow" />
        </div>
        <Badge variant="leaf">Open Source · Contribute</Badge>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Build <span className="gradient-text-berry">StrawberryDB</span> Together
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
          StrawberryDB is open-source! If you want to work with me, collaborate on database
          abstraction architecture, or contribute features and bug fixes to the package, reach out
          on LinkedIn or jump straight into the GitHub repo.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-6 py-3 text-sm font-semibold text-white shadow-berry-glow transition hover:-translate-y-0.5 hover:bg-berry-500"
          >
            <Linkedin className="h-4 w-4" />
            Contact Me on LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={LINKS.githubRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-obsidian-600 bg-obsidian-850 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:-translate-y-0.5 hover:border-berry-500/60"
          >
            <Github className="h-4 w-4" />
            Open GitHub Repo
          </a>
          <a
            href={LINKS.npm}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-obsidian-700 bg-obsidian-900 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-leaf-500/50"
          >
            <Package className="h-4 w-4 text-berry-400" />
            View on npm
          </a>
        </div>
      </div>

      <div className="mt-14 grid min-w-0 gap-5 md:grid-cols-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              data-reveal
              className="min-w-0 rounded-2xl border border-obsidian-700/80 bg-obsidian-900/70 p-5 sm:p-6"
            >
              <div className="inline-flex rounded-xl border border-berry-500/30 bg-berry-500/10 p-2.5 text-berry-300">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-white">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.body}</p>
            </div>
          );
        })}
      </div>

      <div data-reveal className="mt-12 grid min-w-0 gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <h3 className="font-display text-xl font-semibold text-white">Clone the Repository</h3>
          <CodeBlock
            label="terminal"
            accent="berry"
            code={`git clone https://github.com/KashyapDas/StrawberryDB.git
cd StrawberryDB
npm install`}
          />
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-obsidian-700/80 bg-obsidian-900/70 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-berry-400">
              Maintainer
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {LINKS.authorName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              I built StrawberryDB to bridge PostgreSQL and MongoDB with a single developer-friendly
              Proxy interface. Open to collaborations, freelance engineering partnerships, and
              open-source contributions!
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={LINKS.githubProfile}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-obsidian-600 bg-obsidian-800 px-3.5 py-2 text-xs font-semibold text-white hover:border-white/30"
            >
              <Github className="h-3.5 w-3.5" />
              github.com/kashyapdas
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
