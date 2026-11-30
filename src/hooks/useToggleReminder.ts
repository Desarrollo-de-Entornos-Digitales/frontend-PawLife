'use client';

import { useState } from 'react';
import { ApiError } from '@/lib/api';
import { remindersService } from '@/services/reminders.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { ReminderWithPet } from '@/types/reminder';

/** Lo que dura la animación del círculo en ReminderRow. */
const ANIMATION_MS = 200;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Marca y desmarca recordatorios.
 *
 * El círculo cambia al instante (`pending`), pero la fila solo cambia de grupo
 * cuando el backend confirma (`onConfirmed`). Si falla, el círculo vuelve a como
 * estaba y sale un aviso rojo.
 */
export function useToggleReminder(onConfirmed: (reminder: ReminderWithPet, completed: boolean) => void) {
  const [pending, setPending] = useState<Record<number, boolean>>({});

  const toggle = async (reminder: ReminderWithPet) => {
    const completed = !reminder.completed;
    const { addNotification } = useNotificationsStore.getState();
    setPending((previous) => ({ ...previous, [reminder.id]: completed }));

    try {
      await Promise.all([remindersService.update(reminder.id, { completed }), wait(ANIMATION_MS)]);
      onConfirmed(reminder, completed);
      addNotification('success', completed ? 'Recordatorio completado' : 'Recordatorio pendiente');
    } catch (err) {
      addNotification('error', err instanceof ApiError ? err.message : 'No se pudo guardar el cambio.');
    } finally {
      setPending((previous) => {
        const next = { ...previous };
        delete next[reminder.id];
        return next;
      });
    }
  };

  return { pending, toggle };
}
