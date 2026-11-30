'use client';

import { useState } from 'react';
import { ConfirmDialog } from '@/components/agenda/ConfirmDialog';
import { formatDayMonth, formatTime } from '@/lib/agenda-dates';
import { ApiError } from '@/lib/api';
import { appointmentsService } from '@/services/appointments.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { AppointmentWithRelations } from '@/types/appointment';
import { petName } from './appointment-display';

export function CancelAppointmentModal({
  appointment,
  onClose,
  onCancelled,
}: {
  appointment: AppointmentWithRelations;
  onClose: () => void;
  onCancelled: (message: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const date = new Date(appointment.appointmentDate);
  const when = `del ${formatDayMonth(date)} a las ${formatTime(date)}`;

  const confirm = async () => {
    setBusy(true);
    const { addNotification } = useNotificationsStore.getState();

    try {
      await appointmentsService.cancel(appointment.id);
      addNotification('success', 'Cita cancelada');
      onCancelled(`Cancelaste la cita de ${petName(appointment)} ${when}`);
    } catch (err) {
      addNotification('error', err instanceof ApiError ? err.message : 'No se pudo cancelar la cita.');
      setBusy(false);
    }
  };

  return (
    <ConfirmDialog
      title="¿Cancelar esta cita?"
      message={`Se cancelará la cita de ${petName(appointment)} ${when.replace(/\.$/, '')}. Seguirá en tu historial como cancelada.`}
      keepLabel="Conservar cita"
      confirmLabel="Sí, cancelar"
      busy={busy}
      onKeep={onClose}
      onConfirm={confirm}
    />
  );
}
