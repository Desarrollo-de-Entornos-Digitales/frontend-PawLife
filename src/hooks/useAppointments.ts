'use client';

import { useEffect, useState } from 'react';
import { appointmentsService } from '@/services/appointments.service';
import { ApiError } from '@/lib/api';
import { listMyPets } from '@/lib/agenda-scope';
import type { Appointment, AppointmentWithRelations } from '@/types/appointment';
import type { User } from '@/types/auth';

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

interface SettledAgenda {
  scope: string;
  token: number;
  appointments: AppointmentWithRelations[];
  error: string | null;
}

/** Pide las citas que le corresponden a la persona, según su rol. */
async function fetchAgenda(user: User): Promise<AppointmentWithRelations[]> {
  if (user.role.name === 'veterinarian') {
    return appointmentsService.list({ vetId: user.id });
  }

  if (user.role.name === 'owner') {
    const [pets, appointments] = await Promise.all([listMyPets(user), appointmentsService.list()]);
    const mine = new Set(pets.map((pet) => pet.id));
    return appointments.filter((appointment) => mine.has(appointment.petId));
  }

  return appointmentsService.list();
}

/**
 * Citas para la pantalla «Mis citas», de la más próxima en el tiempo a la última.
 *
 * Al cambiar `reloadToken` (después de agendar, editar o cancelar) vuelve a
 * pedirlas sin borrar lo que ya está en pantalla. Solo muestra la carga la
 * primera vez, o al reintentar después de un error.
 */
export function useAppointmentAgenda(user: User | null, reloadToken = 0) {
  const [settled, setSettled] = useState<SettledAgenda | null>(null);
  const scope = user ? `${user.role.name}:${user.id}` : '';

  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    fetchAgenda(user)
      .then((result) => {
        if (cancelled) return;
        const sorted = [...result].sort(
          (a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime(),
        );
        setSettled({ scope, token: reloadToken, appointments: sorted, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
          scope,
          token: reloadToken,
          appointments: [],
          error: err instanceof ApiError ? err.message : 'No se pudieron cargar las citas.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [user, scope, reloadToken]);

  const loading =
    settled === null ||
    settled.scope !== scope ||
    (settled.error !== null && settled.token !== reloadToken);

  return {
    appointments: loading ? [] : settled.appointments,
    loading,
    error: loading ? null : settled.error,
  };
}
