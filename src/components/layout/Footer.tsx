import { Link } from 'react-router-dom';
import { Github, Linkedin, Package } from 'lucide-react';
import { StrawberryLogo } from '../common/StrawberryLogo';
import { LINKS } from '../../data/links';

export function Footer() {
  return (
    <footer className="border-t border-obsidian-800 bg-obsidian-950/90">
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid min-w-0 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <StrawberryLogo size={28} />
              <span className="font-display text-lg font-bold text-white">
                Strawberry<span className="text-berry-400">DB</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              Unified Hybrid ORM/ODM abstraction layer for PostgreSQL (via{' '}
              <code className="text-zinc-200">pg.Pool</code>) and MongoDB (via{' '}
              <code className="text-zinc-200">mongoose</code>). Write once, switch backends without
              rewriting database logic.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Open-source project created by{' '}
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-berry-300 hover:underline"
              >
                {LINKS.authorName}
              </a>
              . Reach out anytime to collaborate or contribute!
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Documentation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li><Link to="/docs" className="hover:text-white">Overview &amp; Proxy</Link></li>
              <li><Link to="/docs/connect" className="hover:text-white">Connecting</Link></li>
              <li><Link to="/docs/types" className="hover:text-white">Data Types &amp; Fields</Link></li>
              <li><Link to="/docs/api" className="hover:text-white">API Reference</Link></li>
              <li><Link to="/docs/connectors" className="hover:text-white">Database Connectors</Link></li>
              <li><Link to="/docs/summary" className="hover:text-white">Quick Summary</Link></li>
              <li><Link to="/playground" className="hover:text-berry-300">Interactive Playground</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Links &amp; Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href={LINKS.npm}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Package className="h-4 w-4 text-berry-400" />
                  npm: strawberrydb
                </a>
              </li>
              <li>
                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Github className="h-4 w-4 text-zinc-300" />
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={LINKS.githubProfile}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Github className="h-4 w-4 text-zinc-300" />
                  @kashyapdas
                </a>
              </li>
              <li>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-obsidian-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} StrawberryDB · Open Source under {LINKS.authorName}</p>
          <p className="font-mono text-zinc-400">{LINKS.installCmd}</p>
        </div>
      </div>
    </footer>
  );
}
