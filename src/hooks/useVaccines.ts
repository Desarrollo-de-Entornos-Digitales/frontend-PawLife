'use client';
 
import { useEffect, useState } from 'react';
import { vaccinesService } from '@/services/vaccines.service';
import { ApiError } from '@/lib/api';
import type { Vaccine } from '@/types/vaccine';
 
interface Settled {
  key: number;
  vaccines: Vaccine[];
  error: string | null;
}
 
/** Carga las vacunas de una mascota. */
export function useVaccines(petId: number | null) {
  const [settled, setSettled] = useState<Settled | null>(null);
 
  useEffect(() => {
    if (petId === null) return;
 
    let cancelled = false;
 
    vaccinesService
      .listByPet(petId)
      .then((vaccines) => {
        if (!cancelled) setSettled({ key: petId, vaccines, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          key: petId,
          vaccines: [],
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar las vacunas.',
        });
      });
 
    return () => {
      cancelled = true;
    };
  }, [petId]);
 
  const loading = petId !== null && settled?.key !== petId;
 
  return {
    vaccines: settled?.vaccines ?? [],
    loading,
    error: loading ? null : settled?.error ?? null,
  };
}