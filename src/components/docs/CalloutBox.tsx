import type { ReactNode } from 'react';
import { AlertTriangle, Info } from 'lucide-react';

interface CalloutBoxProps {
  variant?: 'warning' | 'info';
  title: string;
  children: ReactNode;
}

export function CalloutBox({ variant = 'info', title, children }: CalloutBoxProps) {
  const isWarn = variant === 'warning';

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 ${
        isWarn
          ? 'border-seed-500/40 bg-seed-500/10 text-seed-100'
          : 'border-sky-500/35 bg-sky-500/10 text-sky-100'
      }`}
    >
      <div className="flex items-start gap-3">
        {isWarn ? (
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-seed-400" />
        ) : (
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
        )}
        <div className="min-w-0">
          <h4 className={`text-sm font-semibold ${isWarn ? 'text-seed-300' : 'text-sky-300'}`}>
            {title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">{children}</p>
        </div>
      </div>
    </div>
  );
}
