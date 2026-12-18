import type { ReactNode } from 'react';

type BadgeVariant = 'berry' | 'leaf' | 'seed' | 'neutral' | 'sql' | 'mongo';

const STYLES: Record<BadgeVariant, string> = {
  berry: 'bg-berry-500/15 text-berry-300 border-berry-500/30',
  leaf: 'bg-leaf-500/15 text-leaf-300 border-leaf-500/30',
  seed: 'bg-seed-500/15 text-seed-300 border-seed-500/30',
  neutral: 'bg-white/5 text-zinc-300 border-white/10',
  sql: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  mongo: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'berry', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
