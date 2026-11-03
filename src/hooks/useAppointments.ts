'use client';

import { useEffect, useState } from 'react';
import { appointmentsService } from '@/services/appointments.service';
import { ApiError } from '@/lib/api';
import type { Appointment } from '@/types/appointment';

interface Settled {
  key: number;
  appointments: Appointment[];
  error: string | null;
}

/** Carga las citas de una mascota, de la más reciente a la más antigua. */
export function useAppointments(petId: number | null) {
  const [settled, setSettled] = useState<Settled | null>(null);

  useEffect(() => {
    if (petId === null) return;

    let cancelled = false;

    appointmentsService
      .listByPet(petId)
      .then((result) => {
        if (cancelled) return;
        const sorted = [...result].sort(
          (a, b) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime(),
        );
        setSettled({ key: petId, appointments: sorted, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          key: petId,
          appointments: [],
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar las citas.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [petId]);

  const loading = petId !== null && settled?.key !== petId;

  return {
    appointments: settled?.appointments ?? [],
    loading,
    error: loading ? null : settled?.error ?? null,
  };
}
