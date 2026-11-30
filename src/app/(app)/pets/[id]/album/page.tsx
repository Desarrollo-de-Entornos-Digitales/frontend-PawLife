'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AlbumBook } from '@/components/pets/AlbumBook';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';
import { usePhotos } from '@/hooks/usePhotos';

const SHELL = 'mx-auto w-full max-w-5xl px-4 py-6 sm:px-6';

export default function PetAlbumPage() {
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [reloadToken] = useState(0);

  const { pet, loading: petLoading, error: petError } = usePet(petId);
  const { photos, loading: photosLoading, error: photosError } = usePhotos(petId, reloadToken);

  if (petId === null) {
    return (
      <div className={SHELL}>
        <Alert tone="error">El identificador de la mascota no es válido.</Alert>
      </div>
    );
  }

  if (petLoading || photosLoading) {
    return (
      <div className={`${SHELL} space-y-4`}>
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-6 rounded-xl border border-cream-300 bg-cream-50 p-6 md:grid-cols-2">
          <Skeleton className="h-80 w-full rounded-lg" />
          <Skeleton className="h-80 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  const error = petError ?? photosError;
  if (error) {
    return (
      <div className={`${SHELL} space-y-4`}>
        <Link href={`/pets/${petId}`} className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100">
          ← Volver al detalle
        </Link>
        <Alert tone="error">{error}</Alert>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className={SHELL}>
        <Alert tone="info">No encontramos esta mascota.</Alert>
      </div>
    );
  }

  const totalSpreads = Math.max(1, Math.ceil(photos.length / 2));
  const safeSpread = Math.min(spreadIndex, totalSpreads - 1);

  return (
    <div className="flex-1 bg-cream-100 dark:bg-navy-900">
      <div className={`${SHELL} space-y-5`}>
        <Link
          href={`/pets/${pet.id}`}
          className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100 dark:hover:text-cream-100"
        >
          ← Volver a {pet.name}
        </Link>

        <header>
          <h1 className="font-display text-[32px] font-semibold leading-tight text-navy-900 dark:text-cream-100">
            Álbum de {pet.name}
          </h1>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-100">
            {photos.length === 0
              ? 'Todavía no hay fotos guardadas'
              : `${photos.length} ${photos.length === 1 ? 'foto guardada' : 'fotos guardadas'}`}
          </p>
        </header>

        <AlbumBook
          petName={pet.name}
          photos={photos}
          spreadIndex={safeSpread}
          onPrevSpread={() => setSpreadIndex((p) => Math.max(0, p - 1))}
          onNextSpread={() => setSpreadIndex((p) => Math.min(totalSpreads - 1, p + 1))}
          canPrev={safeSpread > 0}
          canNext={safeSpread < totalSpreads - 1}
          totalSpreads={totalSpreads}
        />
      </div>
    </div>
  );
}
