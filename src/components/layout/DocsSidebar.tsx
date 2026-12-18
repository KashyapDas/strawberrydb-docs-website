import { NavLink } from 'react-router-dom';
import { ArrowLeftRight, BookOpen, Code2, Database, Layers, Table2 } from 'lucide-react';
import { DOCS_NAV_ITEMS, LINKS } from '../../data/links';

const ICONS = [Layers, Database, BookOpen, Code2, ArrowLeftRight, Table2];

interface DocsSidebarProps {
  onNavigate?: () => void;
}

export function DocsSidebar({ onNavigate }: DocsSidebarProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          Package Reference
        </p>
        <nav className="space-y-1" aria-label="Documentation sections">
          {DOCS_NAV_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'border border-berry-500/30 bg-berry-500/15 text-berry-200'
                      : 'border border-transparent text-zinc-400 hover:bg-obsidian-850 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl border border-obsidian-700/70 bg-obsidian-900/70 p-4">
        <p className="text-xs font-semibold text-white">Install</p>
        <code className="mt-2 block rounded-lg border border-obsidian-700 bg-obsidian-950 px-3 py-2 text-xs text-berry-300">
          {LINKS.installCmd}
        </code>
        <p className="mt-3 text-xs leading-relaxed text-zinc-400">
          Open-source hybrid ORM/ODM. Want to contribute or collaborate?{' '}
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-berry-300 underline decoration-berry-500/40 underline-offset-2 hover:text-berry-200"
          >
            Message on LinkedIn
          </a>
          .
        </p>
      </div>
    </div>
  );
}
