'use client';

import { formatDate } from '@/lib/formatters';
import type { Photo } from '@/types/pet';

export interface AlbumBookProps {
  petName: string;
  photos: Photo[];
  spreadIndex: number;
  onPrevSpread: () => void;
  onNextSpread: () => void;
  canPrev: boolean;
  canNext: boolean;
  totalSpreads: number;
  uploadSlot?: React.ReactNode;
}

/**
 * Libro abierto de dos páginas para el álbum de fotos.
 * En modo oscuro el álbum permanece claro, tal como indica el prototipo de Figma.
 */
export function AlbumBook({
  petName,
  photos,
  spreadIndex,
  onPrevSpread,
  onNextSpread,
  canPrev,
  canNext,
  totalSpreads,
  uploadSlot,
}: AlbumBookProps) {
  const start = spreadIndex * 2;
  const leftPhoto = photos[start] ?? null;
  const rightPhoto = photos[start + 1] ?? null;

  return (
    <div className="space-y-4">
      <div className="relative rounded-xl border border-cream-300 bg-cream-50 p-5 text-navy-900 shadow-card sm:p-8">
        {/* Lomo central del libro en escritorio */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-6 left-1/2 hidden w-px -translate-x-1/2 bg-cream-300 md:block"
        />

        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className="flex min-h-[320px] items-center justify-center rounded-lg bg-white p-4 shadow-card">
            {leftPhoto ? (
              <PolaroidCard photo={leftPhoto} petName={petName} />
            ) : (
              uploadSlot ?? <EmptyPageNotice />
            )}
          </div>

          <div className="flex min-h-[320px] items-center justify-center rounded-lg bg-white p-4 shadow-card">
            {rightPhoto ? (
              <PolaroidCard photo={rightPhoto} petName={petName} />
            ) : leftPhoto && uploadSlot ? (
              uploadSlot
            ) : (
              <EmptyPageNotice />
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onPrevSpread}
          disabled={!canPrev}
          aria-label="Página anterior del álbum"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-900 transition-colors hover:border-navy-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronIcon direction="prev" />
        </button>

        <span className="text-sm font-medium text-navy-500 dark:text-navy-100">
          Página {spreadIndex + 1} de {totalSpreads}
        </span>

        <button
          type="button"
          onClick={onNextSpread}
          disabled={!canNext}
          aria-label="Página siguiente del álbum"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-900 transition-colors hover:border-navy-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronIcon direction="next" />
        </button>
      </div>
    </div>
  );
}

function PolaroidCard({ photo, petName }: { photo: Photo; petName: string }) {
  return (
    <figure className="w-full space-y-3 rounded-md border border-cream-300 bg-white p-3 pb-4 shadow-card">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt={photo.description ?? `Foto de ${petName}`}
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="space-y-1 px-1">
        <p className="font-display text-base font-medium text-navy-900">
          {photo.description || `Recuerdo de ${petName}`}
        </p>
        <p className="text-xs text-navy-500">
          {formatDate(photo.takenAt ?? photo.createdAt)}
        </p>
      </figcaption>
    </figure>
  );
}

function EmptyPageNotice() {
  return (
    <p className="text-center text-sm text-navy-300">
      Página disponible para nuevos recuerdos
    </p>
  );
}

function ChevronIcon({ direction }: { direction: 'prev' | 'next' }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === 'prev' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
    </svg>
  );
}
