import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { DocsSidebar } from './DocsSidebar';

export function DocsLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Mobile drawer toggle */}
      <div className="mb-6 flex items-center justify-between rounded-xl border border-obsidian-700 bg-obsidian-900 px-4 py-3 lg:hidden">
        <span className="text-sm font-semibold text-white">Documentation Menu</span>
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-obsidian-600 bg-obsidian-800 px-2.5 py-1.5 text-xs font-medium text-zinc-200"
        >
          {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          {drawerOpen ? 'Close' : 'Browse'}
        </button>
      </div>

      {drawerOpen && (
        <div className="mb-6 rounded-2xl border border-obsidian-700 bg-obsidian-900 p-4 lg:hidden">
          <DocsSidebar onNavigate={() => setDrawerOpen(false)} />
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <DocsSidebar />
          </div>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
