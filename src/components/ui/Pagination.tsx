'use client';

import type { PaginationProps } from '@/components/types';

/** Paginación por páginas numeradas. Solo informa el cambio por props. */
export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="Paginación">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="rounded-md border border-navy-300 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:text-navy-300"
      >
        Anterior
      </button>
      <span className="text-sm text-navy-700">
        Página {page} de {totalPages}
      </span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="rounded-md border border-navy-300 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:text-navy-300"
      >
        Siguiente
      </button>
    </nav>
  );
}
