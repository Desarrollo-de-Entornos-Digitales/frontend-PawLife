/** Cómo se nombra una cita en pantalla. */
import type { AppointmentStatus, AppointmentWithRelations } from '@/types/appointment';
import type { badge } from '@/components/agenda/styles';

type BadgeTone = Exclude<keyof typeof badge, 'base'>;

export const STATUS: Record<AppointmentStatus, { label: string; tone: BadgeTone }> = {
  scheduled: { label: 'Programada', tone: 'warning' },
  confirmed: { label: 'Confirmada', tone: 'neutral' },
  completed: { label: 'Completada', tone: 'success' },
  cancelled: { label: 'Cancelada', tone: 'danger' },
};

/** Solo las citas que aún no ocurren se pueden editar o cancelar. */
export function isOpen(appointment: AppointmentWithRelations): boolean {
  return appointment.status === 'scheduled' || appointment.status === 'confirmed';
}

export function petName(appointment: AppointmentWithRelations): string {
  return appointment.pet?.name ?? 'tu mascota';
}

/** 'con la Dra. Valentina Ruiz', usando el nombre tal como está guardado. */
export function withVet(appointment: AppointmentWithRelations): string {
  const name = appointment.vet?.user?.name;
  if (!name) return 'con el veterinario';
  if (name.startsWith('Dra.')) return `con la ${name}`;
  if (name.startsWith('Dr.')) return `con el ${name}`;
  return `con ${name}`;
}

/**
 * Orden de la lista: primero las que vienen (la más cercana arriba) y
 * después el historial (la más reciente arriba).
 */
export function sortForList(appointments: AppointmentWithRelations[]) {
  const time = (item: AppointmentWithRelations) => new Date(item.appointmentDate).getTime();

  return [...appointments].sort((a, b) => {
    if (isOpen(a) !== isOpen(b)) return isOpen(a) ? -1 : 1;
    return isOpen(a) ? time(a) - time(b) : time(b) - time(a);
  });
}
