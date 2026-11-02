import type { SkeletonProps } from '@/components/types';

/** Placeholder animado para los estados de carga. */
export function Skeleton({ className = 'h-4 w-full' }: SkeletonProps) {
  return <div aria-hidden="true" className={`animate-pulse rounded bg-cream-200 ${className}`} />;
}