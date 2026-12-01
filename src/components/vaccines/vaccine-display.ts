import { addDays, today as todayDay } from '@/lib/day';
import type { Vaccine } from '@/types/vaccine';

export type VaccineStatus = 'applied' | 'upcoming' | 'overdue' | 'pending';

export const STATUS_LABEL: Record<VaccineStatus, string> = {
  applied: 'Aplicada',
  upcoming: 'Próxima',
  overdue: 'Vencida',
  pending: 'Pendiente',
};

/** Con cuántos días de anticipación una dosis pasa a «Próxima». */
const UPCOMING_DAYS = 30;

/**
 * Estado de una vacuna, sacado solo de sus fechas (el backend no lo guarda):
 *  - Pendiente: la fecha de aplicación todavía no llega.
 *  - Aplicada: ya se aplicó y la próxima dosis no existe o todavía está lejos.
 *  - Próxima: la próxima dosis cae entre hoy y los siguientes 30 días.
 *  - Vencida: la próxima dosis ya pasó.
 * Comparar 'AAAA-MM-DD' como texto es correcto: el orden alfabético es el cronológico.
 */
export function vaccineStatus(vaccine: Vaccine, today = todayDay()): VaccineStatus {
  const applied = vaccine.applicationDate.slice(0, 10);
  const next = vaccine.nextDoseDate?.slice(0, 10) ?? null;

  if (applied > today) return 'pending';
  if (next === null) return 'applied';
  if (next < today) return 'overdue';
  return next <= addDays(today, UPCOMING_DAYS) ? 'upcoming' : 'applied';
}

/** Más recientes primero; si coinciden en fecha, la última registrada arriba. */
export function sortVaccines(vaccines: Vaccine[]): Vaccine[] {
  return [...vaccines].sort(
    (a, b) =>
      b.applicationDate.slice(0, 10).localeCompare(a.applicationDate.slice(0, 10)) || b.id - a.id,
  );
}

/** Números de las tres tarjetas de arriba. */
export function summarize(vaccines: Vaccine[], today = todayDay()) {
  const statuses = vaccines.map((vaccine) => vaccineStatus(vaccine, today));
  const overdue = statuses.filter((status) => status === 'overdue').length;
  const pending = statuses.filter((status) => status === 'pending').length;

  // La dosis futura más cercana, aunque falte más de un mes.
  const next =
    vaccines
      .filter((vaccine) => (vaccine.nextDoseDate?.slice(0, 10) ?? '') >= today)
      .sort((a, b) => a.nextDoseDate!.localeCompare(b.nextDoseDate!))[0] ?? null;

  // La que lleva más tiempo vencida, para nombrarla en la tarjeta roja.
  const oldestOverdue =
    vaccines
      .filter((vaccine) => vaccineStatus(vaccine, today) === 'overdue')
      .sort((a, b) => a.nextDoseDate!.localeCompare(b.nextDoseDate!))[0] ?? null;

  return {
    total: vaccines.length,
    /** Al día: ni vencidas ni por aplicar. */
    upToDate: vaccines.length - overdue - pending,
    overdue,
    next,
    oldestOverdue,
  };
}
