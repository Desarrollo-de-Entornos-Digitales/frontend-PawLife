'use client';

import { useCallback, useEffect, useState } from 'react';
import { listMyPets } from '@/lib/agenda-scope';
import { ApiError } from '@/lib/api';
import { remindersService } from '@/services/reminders.service';
import type { User } from '@/types/auth';
import type { ReminderWithPet } from '@/types/reminder';

interface Settled {
  scope: string;
  token: number;
  reminders: ReminderWithPet[];
  error: string | null;
}

/** Pide los recordatorios que le corresponden a la persona, según su rol. */
async function fetchReminders(user: User): Promise<ReminderWithPet[]> {
  if (user.role.name === 'veterinarian') {
    return remindersService.list({ createdByUserId: user.id });
  }

  if (user.role.name === 'owner') {
    const [pets, reminders] = await Promise.all([listMyPets(user), remindersService.list()]);
    const mine = new Set(pets.map((pet) => pet.id));
    return reminders.filter((reminder) => mine.has(reminder.petId));
  }

  return remindersService.list();
}

/**
 * Recordatorios de la pantalla «Mis recordatorios».
 *
 * Mismo patrón que las citas: al cambiar `reloadToken` vuelve a pedirlos sin
 * borrar lo que ya está en pantalla.
 */
export function useReminders(user: User | null, reloadToken = 0) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const scope = user ? `${user.role.name}:${user.id}` : '';

  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    fetchReminders(user)
      .then((reminders) => {
        if (!cancelled) setSettled({ scope, token: reloadToken, reminders, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          scope,
          token: reloadToken,
          reminders: [],
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar los recordatorios.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [user, scope, reloadToken]);

  /** Refleja en pantalla un cambio que el backend ya confirmó. */
  const setCompletedLocally = useCallback((id: number, completed: boolean) => {
    setSettled(
      (previous) =>
        previous && {
          ...previous,
          reminders: previous.reminders.map((item) =>
            item.id === id ? { ...item, completed } : item,
          ),
        },
    );
  }, []);

  const loading =
    settled === null ||
    settled.scope !== scope ||
    (settled.error !== null && settled.token !== reloadToken);

  return {
    reminders: loading ? [] : settled.reminders,
    loading,
    error: loading ? null : settled.error,
    setCompletedLocally,
  };
}
