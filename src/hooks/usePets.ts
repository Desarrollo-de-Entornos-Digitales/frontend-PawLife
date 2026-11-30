'use client';

import { useEffect, useState } from 'react';
import { petsService, subscribePetsChanged } from '@/services/pets.service';
import { ApiError } from '@/lib/api';
import type { PageMeta } from '@/types/api';
import type { Pet, PetSex, PetSpecies } from '@/types/pet';

interface UsePetsParams {
  name?: string;
  species?: PetSpecies;
  sex?: PetSex;
  /** Solo las mascotas de esta persona. */
  ownerId?: number;
  page: number;
  limit?: number;
  /** Cambiar este número vuelve a pedir el listado (tras crear una mascota). */
  reloadToken?: number;
}

/** Resultado ya resuelto, junto con la petición a la que corresponde. */
interface Settled {
  key: string;
  items: Pet[];
  meta: PageMeta | null;
  error: string | null;
}

/**
 * Carga el listado paginado de mascotas.
 *
 * Los parámetros son primitivos a propósito: si pasáramos un objeto,
 * cambiaría de identidad en cada render y el efecto se dispararía siempre.
 *
 * `loading` NO es un estado: se deriva de si el resultado guardado
 * corresponde a la petición actual. Así el efecto no llama a setState
 * de forma síncrona, que es lo que prohíbe la regla de lint
 * react-hooks/set-state-in-effect (provoca renders en cascada).
 */
export function usePets({ name, species, sex, ownerId, page, limit = 9, reloadToken = 0 }: UsePetsParams) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const [mutationVersion, setMutationVersion] = useState(0);

  useEffect(() => {
    return subscribePetsChanged(() => setMutationVersion((v) => v + 1));
  }, []);

  // Identifica la petición actual. Si cambia, lo guardado ya no sirve.
  const key = `${name ?? ''}|${species ?? ''}|${sex ?? ''}|${ownerId ?? ''}|${page}|${limit}|${reloadToken}|${mutationVersion}`;

  useEffect(() => {
    // `cancelled` evita pintar la respuesta de una petición vieja
    // si la persona cambió el filtro mientras llegaba.
    let cancelled = false;

    petsService
      .list({ name, species, sex, ownerId, page, limit })
      .then((result) => {
        if (!cancelled) setSettled({ key, items: result.items, meta: result.meta, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          key,
          items: [],
          meta: null,
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar las mascotas.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [key, name, species, sex, ownerId, page, limit, reloadToken]);

  const loading = settled?.key !== key;

  return {
    items: settled?.items ?? [],
    meta: settled?.meta ?? null,
    loading,
    // Mientras carga no mostramos el error de la petición anterior.
    error: loading ? null : settled?.error ?? null,
  };
}
