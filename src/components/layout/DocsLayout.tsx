import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { DocsSidebar } from './DocsSidebar';

export function DocsLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
      <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-obsidian-700 bg-obsidian-900 px-4 py-3 lg:hidden">
        <span className="text-sm font-semibold text-white">Documentation Menu</span>
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-controls="mobile-docs-navigation"
          aria-label={drawerOpen ? 'Close documentation menu' : 'Open documentation menu'}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-obsidian-600 bg-obsidian-800 px-3 py-2 text-xs font-medium text-zinc-200"
        >
          {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          {drawerOpen ? 'Close' : 'Browse'}
        </button>
      </div>

      {drawerOpen && (
        <div id="mobile-docs-navigation" className="mb-6 rounded-2xl border border-obsidian-700 bg-obsidian-900 p-4 lg:hidden">
          <DocsSidebar onNavigate={() => setDrawerOpen(false)} />
        </div>
      )}

      <div className="grid min-w-0 gap-7 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden min-w-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <DocsSidebar />
          </div>
        </aside>

        <main className="w-full min-w-0 overflow-visible">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
