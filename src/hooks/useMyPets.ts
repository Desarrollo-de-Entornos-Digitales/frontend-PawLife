'use client';

import { useEffect, useState } from 'react';
import { listMyPets } from '@/lib/agenda-scope';
import { ApiError } from '@/lib/api';
import type { User } from '@/types/auth';
import type { Pet } from '@/types/pet';

/** Todas las mascotas de la persona (el veterinario ve las de todos). */
export function useMyPets(user: User) {
  const [settled, setSettled] = useState<{ pets: Pet[]; error: string | null } | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    listMyPets(user)
      .then((pets) => {
        if (!cancelled) setSettled({ pets, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          pets: [],
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar las mascotas.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [user, attempt]);

  return {
    pets: settled?.pets ?? [],
    loading: settled === null,
    error: settled?.error ?? null,
    retry: () => {
      setSettled(null);
      setAttempt((value) => value + 1);
    },
  };
}
