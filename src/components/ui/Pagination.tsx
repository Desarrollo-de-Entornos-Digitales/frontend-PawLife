'use client';

import type { PaginationProps } from '@/components/types';

/**
 * Paginación por páginas numeradas, como en el prototipo: flechas a los lados,
 * los números al centro con elipsis cuando hay muchas páginas, y debajo el
 * texto de cuántos registros se están mostrando.
 */
export function Pagination({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
  onCard = false,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const from = limit ? (page - 1) * limit + 1 : null;
  const to = limit && total ? Math.min(page * limit, total) : null;

  return (
    <nav className="space-y-2" aria-label="Paginación">
      <div className="flex items-center justify-center gap-2">
        <Arrow
          direction="prev"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        />

        {pageList(page, totalPages).map((item, index) =>
          item === 'gap' ? (
            <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-sm text-navy-500">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === page ? 'page' : undefined}
              aria-label={`Página ${item}`}
              className={`h-10 min-w-[40px] rounded-lg px-3 text-sm font-medium transition-colors duration-150 ease-out ${
                item === page
                  ? `bg-navy-900 text-cream-100 ${onCard ? '' : 'dark:bg-cream-100 dark:text-navy-900'}`
                  : `border border-navy-100 bg-white text-navy-900 hover:border-navy-300 ${
                      onCard ? '' : 'dark:border-navy-300 dark:bg-navy-900 dark:text-cream-100'
                    }`
              }`}
            >
              {item}
            </button>
          ),
        )}

        <Arrow
          direction="next"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        />
      </div>

      {from !== null && to !== null && total !== undefined && (
        <p className={`text-center text-sm text-navy-500 ${onCard ? '' : 'dark:text-navy-100'}`}>
          Mostrando {from}–{to} de {total}
        </p>
      )}
    </nav>
  );
}

/**
 * Qué números mostrar: siempre la primera y la última, la actual con una
 * vecina a cada lado, y elipsis donde se salten páginas.
 */
function pageList(page: number, totalPages: number): (number | 'gap')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set<number>([1, totalPages, page]);
  if (page - 1 > 1) pages.add(page - 1);
  if (page + 1 < totalPages) pages.add(page + 1);

  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];

  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) out.push('gap');
    out.push(value);
  });

  return out;
}

/** Flecha de anterior/siguiente. */
function Arrow({
  direction,
  disabled,
  onClick,
}: {
  direction: 'prev' | 'next';
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Página anterior' : 'Página siguiente'}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-100 bg-white text-navy-900 transition-colors hover:border-navy-300 disabled:cursor-not-allowed disabled:border-navy-50 disabled:bg-cream-50 disabled:text-navy-300"
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={direction === 'prev' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
      </svg>
    </button>
  );
}
