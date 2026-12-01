'use client';

import { useEffect, useState } from 'react';
import { vaccinesService } from '@/services/vaccines.service';
import { ApiError } from '@/lib/api';
import type { Vaccine } from '@/types/vaccine';

interface Settled {
  key: string;
  vaccines: Vaccine[];
  error: string | null;
}

/**
 * Carga las vacunas de una mascota.
 *
 * `reloadToken` sirve para volver a pedirlas (tras registrar una o al pulsar
 * «Reintentar»): cambia la clave de la petición. `loading` se deriva de la
 * clave, no es un estado, para no llamar setState dentro del efecto.
 */
export function useVaccines(petId: number | null, reloadToken = 0) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const key = petId === null ? '' : `${petId}|${reloadToken}`;

  useEffect(() => {
    if (petId === null) return;

    let cancelled = false;

    vaccinesService
      .listByPet(petId)
      .then((vaccines) => {
        if (!cancelled) setSettled({ key, vaccines, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          key,
          vaccines: [],
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar las vacunas.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [petId, key]);

  const loading = petId !== null && settled?.key !== key;

  return {
    vaccines: settled?.vaccines ?? [],
    loading,
    error: loading ? null : settled?.error ?? null,
  };
}
