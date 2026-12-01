'use client';

import { useEffect, useState } from 'react';
import { ApiError } from '@/lib/api';
import { weightService } from '@/services/weight.service';
import type { WeightRecord } from '@/types/weight';

interface Settled {
  key: string;
  records: WeightRecord[];
  error: string | null;
}

/**
 * Carga los registros de peso de una mascota. Mismo patrón que useVaccines:
 * `reloadToken` vuelve a pedirlos y `loading` se deriva de la clave.
 */
export function useWeightRecords(petId: number | null, reloadToken = 0) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const key = petId === null ? '' : `${petId}|${reloadToken}`;

  useEffect(() => {
    if (petId === null) return;

    let cancelled = false;

    weightService
      .listByPet(petId)
      .then((records) => {
        if (!cancelled) setSettled({ key, records, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          key,
          records: [],
          error: err instanceof ApiError ? err.message : 'No se pudo cargar el peso.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [petId, key]);

  const loading = petId !== null && settled?.key !== key;

  return {
    records: settled?.records ?? [],
    loading,
    error: loading ? null : settled?.error ?? null,
  };
}
