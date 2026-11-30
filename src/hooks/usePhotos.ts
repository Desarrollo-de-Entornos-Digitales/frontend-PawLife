'use client';

import { useEffect, useState } from 'react';
import { ApiError } from '@/lib/api';
import { photosService } from '@/services/photos.service';
import type { Photo } from '@/types/pet';

interface Settled {
  key: string;
  photos: Photo[];
  error: string | null;
}

/**
 * Carga las fotos del álbum de una mascota.
 * Sigue el patrón de usePets: loading derivado por clave y bandera cancelled.
 */
export function usePhotos(petId: number | null, reloadToken = 0) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const key = petId !== null ? `${petId}|${reloadToken}` : 'none';

  useEffect(() => {
    if (petId === null) return;
    let cancelled = false;

    photosService
      .listByPet(petId)
      .then((photos) => {
        if (!cancelled) setSettled({ key, photos, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          key,
          photos: [],
          error: err instanceof ApiError ? err.message : 'No se pudo cargar el álbum de fotos.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [key, petId]);

  const loading = petId !== null && settled?.key !== key;

  return {
    photos: settled?.key === key ? settled.photos : [],
    loading,
    error: loading ? null : settled?.error ?? null,
  };
}
