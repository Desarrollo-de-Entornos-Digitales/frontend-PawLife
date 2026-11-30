'use client';

import { useEffect, useState } from 'react';
import { petsService, subscribePetsChanged } from '@/services/pets.service';
import { ApiError } from '@/lib/api';
import type { Pet } from '@/types/pet';

interface Settled {
  key: number;
  pet: Pet | null;
  error: string | null;
}

/**
 * Carga una mascota por id, para la pantalla de detalle.
 * `loading` se deriva de si el resultado guardado es el de este id,
 * para no llamar setState dentro del efecto.
 */
export function usePet(id: number | null, reloadToken = 0) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const [mutationVersion, setMutationVersion] = useState(0);

  useEffect(() => {
    return subscribePetsChanged(() => setMutationVersion((v) => v + 1));
  }, []);

  const requestKey = id !== null ? `${id}|${reloadToken}|${mutationVersion}` : null;

  useEffect(() => {
    if (id === null) return;

    let cancelled = false;

    petsService
      .getById(id)
      .then((pet) => {
        if (!cancelled) setSettled({ key: id, pet, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        // 404 Not Found ("no encontrado") = esa mascota no existe.
        setSettled({
          key: id,
          pet: null,
          error: err instanceof ApiError ? err.message : 'No se pudo cargar la mascota.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [id, requestKey]);

  const loading = id !== null && settled?.key !== id;

  return {
    pet: settled?.pet ?? null,
    loading,
    error: loading ? null : settled?.error ?? null,
  };
}
