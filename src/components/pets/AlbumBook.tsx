'use client';

import { useEffect, useState } from 'react';
import { formatDate } from '@/lib/formatters';
import { PhotoImg } from '@/components/ui/PhotoImg';
import type { Photo } from '@/types/pet';

export interface OptimisticUpload {
  previewUrl: string;
  description?: string;
}

export interface AlbumBookProps {
  petName: string;
  photos: Photo[];
  optimisticUpload?: OptimisticUpload | null;
  justUploadedId?: number | null;
  spreadIndex: number;
  onPrevSpread: () => void;
  onNextSpread: () => void;
  onSelectSpread: (index: number) => void;
  canPrev: boolean;
  canNext: boolean;
  totalSpreads: number;
  uploadSlot?: React.ReactNode;
  onDeletePhoto?: (photoId: number) => void;
  deletingId?: number | null;
}

/**
 * Libro abierto de dos páginas para el álbum de fotos, fiel al Figma.
 * En modo oscuro el álbum permanece claro, tal como indica el prototipo.
 */
export function AlbumBook({
  petName,
  photos,
  optimisticUpload = null,
  justUploadedId = null,
  spreadIndex,
  onPrevSpread,
  onNextSpread,
  onSelectSpread,
  canPrev,
  canNext,
  totalSpreads,
  uploadSlot,
  onDeletePhoto,
  deletingId = null,
}: AlbumBookProps) {
  type SlotItem =
    | { kind: 'photo'; photo: Photo }
    | { kind: 'optimistic'; upload: OptimisticUpload };

  const slots: SlotItem[] = photos.map((photo) => ({ kind: 'photo', photo }));
  if (optimisticUpload) {
    slots.push({ kind: 'optimistic', upload: optimisticUpload });
  }

  const start = spreadIndex * 2;
  const leftItem = slots[start] ?? null;
  const rightItem = slots[start + 1] ?? null;
  const isEmpty = slots.length === 0;

  const renderSlot = (item: SlotItem | null, isRightPage: boolean) => {
    if (item?.kind === 'photo') {
      return (
        <PolaroidCard
          photo={item.photo}
          petName={petName}
          animateEntry={item.photo.id === justUploadedId}
          onDelete={onDeletePhoto ? () => onDeletePhoto(item.photo.id) : undefined}
          deleting={deletingId === item.photo.id}
        />
      );
    }
    if (item?.kind === 'optimistic') {
      return <OptimisticPolaroid upload={item.upload} petName={petName} />;
    }
    if (isEmpty && !isRightPage) {
      return uploadSlot ?? <EmptyAlbumFrame petName={petName} />;
    }
    if (isEmpty && isRightPage) {
      return <EmptyAlbumFrame petName={petName} />;
    }
    if (isRightPage && leftItem && uploadSlot) {
      return uploadSlot;
    }
    return <EmptyPageNotice />;
  };

  return (
    <div className="space-y-4">
      <div className="relative flex items-center gap-3">
        <button
          type="button"
          onClick={onPrevSpread}
          disabled={!canPrev}
          aria-label="Página anterior del álbum"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-cream-100 shadow-card transition-colors hover:bg-navy-700 disabled:cursor-not-allowed disabled:bg-navy-100 disabled:text-navy-300 sm:flex"
        >
          <ChevronIcon direction="prev" />
        </button>

        <div className="relative flex-1 rounded-xl border border-cream-300 bg-cream-50 p-5 text-navy-900 shadow-card sm:p-8">
          {/* Lomo central del libro en escritorio */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-6 left-1/2 hidden w-px -translate-x-1/2 bg-cream-300 md:block"
          />

          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            <div className="flex min-h-[320px] items-center justify-center rounded-lg bg-white p-4 shadow-card">
              {renderSlot(leftItem, false)}
            </div>

            <div className="flex min-h-[320px] items-center justify-center rounded-lg bg-white p-4 shadow-card">
              {renderSlot(rightItem, true)}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onNextSpread}
          disabled={!canNext}
          aria-label="Página siguiente del álbum"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-cream-100 shadow-card transition-colors hover:bg-navy-700 disabled:cursor-not-allowed disabled:bg-navy-100 disabled:text-navy-300 sm:flex"
        >
          <ChevronIcon direction="next" />
        </button>
      </div>

      {/* Puntos de página en escritorio + flechas compactas en móvil */}
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onPrevSpread}
          disabled={!canPrev}
          aria-label="Página anterior"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-cream-100 disabled:bg-navy-100 disabled:text-navy-300 sm:hidden"
        >
          <ChevronIcon direction="prev" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Páginas del álbum">
          {Array.from({ length: totalSpreads }).map((_, index) => {
            const active = index === spreadIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ir a página ${index + 1}`}
                onClick={() => onSelectSpread(index)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  active ? 'bg-navy-900 dark:bg-cream-100' : 'bg-navy-300/60 hover:bg-navy-500'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNextSpread}
          disabled={!canNext}
          aria-label="Página siguiente"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-cream-100 disabled:bg-navy-100 disabled:text-navy-300 sm:hidden"
        >
          <ChevronIcon direction="next" />
        </button>
      </div>
    </div>
  );
}

function PolaroidCard({
  photo,
  petName,
  animateEntry,
  onDelete,
  deleting,
}: {
  photo: Photo;
  petName: string;
  animateEntry: boolean;
  onDelete?: () => void;
  deleting: boolean;
}) {
  const [entered, setEntered] = useState(!animateEntry);

  useEffect(() => {
    if (!animateEntry) return;
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [animateEntry]);

  return (
    <figure
      className={`w-full space-y-3 rounded-md border border-cream-300 bg-white p-3 pb-4 shadow-card transition-[transform,opacity] duration-[220ms] ease-[var(--ease-out-strong)] ${
        entered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy-50">
        <PhotoImg
          src={photo.url}
          alt={photo.description ?? `Foto de ${petName}`}
          className="h-full w-full object-cover"
          fallback={
            <p className="flex h-full items-center justify-center px-3 text-center text-xs text-navy-500">
              Foto no disponible
            </p>
          }
        />
      </div>
      <figcaption className="flex items-start justify-between gap-2 px-1">
        <div className="space-y-1">
          <p className="font-display text-base font-medium text-navy-900">
            {photo.description || `Recuerdo de ${petName}`}
          </p>
          <p className="text-xs text-navy-500">
            {formatDate(photo.takenAt ?? photo.createdAt)}
          </p>
        </div>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            aria-label="Eliminar foto"
            className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
          >
            {deleting ? 'Quitando…' : 'Eliminar'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

function OptimisticPolaroid({
  upload,
  petName,
}: {
  upload: OptimisticUpload;
  petName: string;
}) {
  return (
    <figure className="w-full space-y-3 rounded-md border border-cream-300 bg-white p-3 pb-4 shadow-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={upload.previewUrl}
          alt={`Subiendo foto de ${petName}`}
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-navy-900/10">
          <span
            aria-label="Subiendo foto"
            className="h-8 w-8 animate-spin rounded-full border-3 border-navy-900 border-t-transparent"
          />
        </div>
      </div>
      <figcaption className="space-y-1 px-1">
        <p className="font-display text-base font-medium text-navy-900">
          {upload.description || `Subiendo recuerdo de ${petName}…`}
        </p>
        <p className="text-xs text-navy-500">Guardando en el álbum</p>
      </figcaption>
    </figure>
  );
}

function EmptyAlbumFrame({ petName }: { petName: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-navy-300 bg-cream-50/50 p-6 text-center">
      <CameraIllustration />
      <p className="font-display text-base font-medium text-navy-900">
        Aún no hay recuerdos de {petName}
      </p>
      <p className="text-xs text-navy-500">
        Usa el marco de «Agregar foto» para guardar su primera polaroid.
      </p>
    </div>
  );
}

function CameraIllustration() {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-navy-300"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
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
