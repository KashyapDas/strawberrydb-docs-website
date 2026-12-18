import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Github, Menu, Package, X } from 'lucide-react';
import { StrawberryLogo } from '../common/StrawberryLogo';
import { LINKS } from '../../data/links';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/docs', label: 'Docs', end: false },
  { to: '/playground', label: 'Playground', end: false },
  { to: '/community', label: 'Open Source', end: false },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-glass sticky top-0 z-50 border-b border-obsidian-700/70">
      <div className="mx-auto flex h-16 min-w-0 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMenuOpen(false)}
        >
          <StrawberryLogo
            size={30}
            className="transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
          />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Strawberry<span className="text-berry-400">DB</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-berry-500/15 text-berry-300'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={LINKS.npm}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-obsidian-700 bg-obsidian-850 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-berry-500/50 hover:text-white"
          >
            <Package className="h-3.5 w-3.5 text-berry-400" />
            npm
          </a>
          <a
            href={LINKS.githubRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-berry-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-berry-500"
          >
            <Github className="h-3.5 w-3.5" />
            Star Repo
          </a>
        </div>

        <button
          type="button"
          className="inline-flex rounded-lg border border-obsidian-700 p-2 text-zinc-300 hover:text-white md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-obsidian-700/70 bg-obsidian-900 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-berry-500/15 text-berry-300'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex gap-2 border-t border-obsidian-700/70 pt-4">
            <a
              href={LINKS.npm}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-obsidian-700 bg-obsidian-850 px-3 py-2 text-xs font-medium text-zinc-200"
            >
              <Package className="h-3.5 w-3.5 text-berry-400" />
              npm
            </a>
            <a
              href={LINKS.githubRepo}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-berry-600 px-3 py-2 text-xs font-semibold text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub Repo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
