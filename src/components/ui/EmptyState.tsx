import type { EmptyStateProps } from '@/components/types';

/** Estado vacío: cuando una lista no trae resultados. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-xl border-2 border-dashed border-navy-300 bg-white/50 px-6 py-14 text-center">
      <p className="font-display text-lg font-semibold text-navy-900">{title}</p>
      {description && <p className="mt-1 text-sm text-navy-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
