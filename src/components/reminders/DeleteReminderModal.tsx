'use client';

import { useState } from 'react';
import { ConfirmDialog } from '@/components/agenda/ConfirmDialog';
import { ApiError } from '@/lib/api';
import { remindersService } from '@/services/reminders.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { ReminderWithPet } from '@/types/reminder';

export function DeleteReminderModal({
  reminder,
  onClose,
  onDeleted,
}: {
  reminder: ReminderWithPet;
  onClose: () => void;
  onDeleted: (message: string) => void;
}) {
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    const { addNotification } = useNotificationsStore.getState();

    try {
      await remindersService.remove(reminder.id);
      addNotification('success', 'Recordatorio eliminado');
      onDeleted(`Eliminaste «${reminder.title}».`);
    } catch (err) {
      addNotification('error', err instanceof ApiError ? err.message : 'No se pudo eliminar el recordatorio.');
      setBusy(false);
    }
  };

  return (
    <ConfirmDialog
      title="¿Eliminar este recordatorio?"
      message={`Se eliminará «${reminder.title}». Esta acción no se puede deshacer.`}
      keepLabel="Conservar"
      confirmLabel="Sí, eliminar"
      busy={busy}
      onKeep={onClose}
      onConfirm={confirm}
    />
  );
}
