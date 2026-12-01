import { today as todayDay } from '@/lib/day';
import type { Vaccine } from '@/types/vaccine';

export type VaccineStatus = 'applied' | 'upcoming' | 'overdue' | 'pending';

export const STATUS_LABEL: Record<VaccineStatus, string> = {
  applied: 'Aplicada',
  upcoming: 'Próxima',
  overdue: 'Vencida',
  pending: 'Pendiente',
};

/**
 * Estado de una vacuna, sacado solo de sus fechas (el backend no lo guarda):
 *  - Pendiente: la fecha de aplicación todavía no llega.
 *  - Aplicada: ya se aplicó y no tiene próxima dosis.
 *  - Próxima: ya se aplicó y su próxima dosis es hoy o después.
 *  - Vencida: la próxima dosis ya pasó.
 * Comparar 'AAAA-MM-DD' como texto es correcto: el orden alfabético es el cronológico.
 */
export function vaccineStatus(vaccine: Vaccine, today = todayDay()): VaccineStatus {
  const applied = vaccine.applicationDate.slice(0, 10);
  const next = vaccine.nextDoseDate?.slice(0, 10) ?? null;

  if (applied > today) return 'pending';
  if (next === null) return 'applied';
  return next < today ? 'overdue' : 'upcoming';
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

  const next =
    vaccines
      .filter((vaccine) => vaccineStatus(vaccine, today) === 'upcoming')
      .sort((a, b) => a.nextDoseDate!.localeCompare(b.nextDoseDate!))[0] ?? null;

  return {
    total: vaccines.length,
    /** Al día: ni vencidas ni por aplicar. */
    upToDate: vaccines.length - overdue - pending,
    overdue,
    next,
  };
}
