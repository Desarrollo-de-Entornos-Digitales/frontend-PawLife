'use client';

import { useEffect, useMemo, useState } from 'react';
import { listMyPets } from '@/lib/agenda-scope';
import { veterinariansService } from '@/services/veterinarians.service';
import type { User } from '@/types/auth';

export interface Option {
  value: string;
  label: string;
}

interface Settled {
  options: Option[];
  error: string | null;
}

/** Carga las opciones de un selector. `load` debe ser estable entre renders. */
function useOptions(load: (() => Promise<Option[]>) | null, failure: string) {
  const [settled, setSettled] = useState<Settled | null>(null);

  useEffect(() => {
    if (!load) return;

    let cancelled = false;

    load()
      .then((options) => {
        if (!cancelled) setSettled({ options, error: null });
      })
      .catch(() => {
        if (!cancelled) setSettled({ options: [], error: failure });
      });

    return () => {
      cancelled = true;
    };
  }, [load, failure]);

  return { options: settled?.options ?? [], error: settled?.error ?? null };
}

const loadVets = async (): Promise<Option[]> =>
  (await veterinariansService.list()).map((vet) => ({
    value: String(vet.userId),
    label: vet.user?.name ?? vet.licenseNumber,
  }));

/** Las mascotas de la persona, listas para un selector. */
export function usePetOptions(user: User | null) {
  const load = useMemo(
    () =>
      user
        ? async () =>
            (await listMyPets(user)).map((pet) => ({ value: String(pet.id), label: pet.name }))
        : null,
    [user],
  );

  return useOptions(load, 'No pudimos cargar tus mascotas.');
}

export function useVetOptions() {
  return useOptions(loadVets, 'No pudimos cargar los veterinarios.');
}
