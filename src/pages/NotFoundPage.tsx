import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { StrawberryLogo } from '../components/common/StrawberryLogo';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <StrawberryLogo size={88} withGlow className="animate-float-slow" />
      <p className="mt-6 font-mono text-sm font-semibold text-berry-400">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white">Page Not Found</h1>
      <p className="mt-3 text-sm text-zinc-400">
        The documentation page you are looking for does not exist or has moved.
      </p>
      <div className="mt-7 flex gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-berry-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/docs"
          className="rounded-xl border border-obsidian-600 bg-obsidian-850 px-5 py-2.5 text-sm font-semibold text-zinc-200 hover:border-berry-500/50"
        >
          Browse Docs
        </Link>
      </div>
    </div>
  );
}
