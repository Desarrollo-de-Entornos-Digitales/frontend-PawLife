import type { EmptyStateProps } from '@/components/types';

/** Estado vacío: cuando una lista no trae resultados. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-navy-300 px-6 py-12 text-center">
      <p className="text-sm font-medium text-navy-900">{title}</p>
      {description && <p className="mt-1 text-sm text-navy-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
