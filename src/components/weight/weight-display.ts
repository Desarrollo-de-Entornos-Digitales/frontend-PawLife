import { addDays, today as todayDay } from '@/lib/day';
import type { WeightRecord } from '@/types/weight';

export type WeightRange = '3M' | '6M' | '1A';

export const RANGE_DAYS: Record<WeightRange, number> = { '3M': 91, '6M': 182, '1A': 365 };

/** Rango saludable en kg. El backend todavía no lo entrega: ver WeightStats. */
export interface IdealRange {
  min: number;
  max: number;
}

const KG = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 2 });

/** 12.4 → '12,4 kg'. */
export function formatKg(value: number): string {
  return `${KG.format(value)} kg`;
}

/** +0,4 kg / −0,3 kg / 0 kg. Redondea a centésimas para no mostrar 0,30000000000000004. */
export function formatDelta(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  if (rounded === 0) return '0 kg';
  return `${rounded > 0 ? '+' : '−'}${KG.format(Math.abs(rounded))} kg`;
}

/** De la más antigua a la más reciente (para la gráfica). */
export function sortAscending(records: WeightRecord[]): WeightRecord[] {
  return [...records].sort(
    (a, b) => a.measurementDate.localeCompare(b.measurementDate) || a.id - b.id,
  );
}

/** Un registro más la diferencia contra el anterior (null si es el primero). */
export interface WeightEntry {
  record: WeightRecord;
  delta: number | null;
}

/** Del más reciente al más antiguo, cada uno con su diferencia contra el anterior. */
export function withDeltas(records: WeightRecord[]): WeightEntry[] {
  const ascending = sortAscending(records);

  return ascending
    .map((record, index) => ({
      record,
      delta: index === 0 ? null : record.weightKg - ascending[index - 1].weightKg,
    }))
    .reverse();
}

/** Los registros de los últimos 3 meses, 6 meses o un año. */
export function inRange(records: WeightRecord[], range: WeightRange, today = todayDay()): WeightRecord[] {
  const from = addDays(today, -RANGE_DAYS[range]);
  return records.filter((record) => record.measurementDate >= from);
}

/** Último registro (el de fecha más reciente). */
export function latestRecord(records: WeightRecord[]): WeightRecord | null {
  const ascending = sortAscending(records);
  return ascending[ascending.length - 1] ?? null;
}

/**
 * Cambio en los últimos 30 días: el peso actual menos el del registro más
 * antiguo que caiga dentro de los 30 días previos al último. Null si el último
 * es el único registro de esa ventana.
 */
export function change30Days(records: WeightRecord[]): { delta: number; since: string } | null {
  const latest = latestRecord(records);
  if (!latest) return null;

  const from = addDays(latest.measurementDate, -30);
  const base = sortAscending(records).find(
    (record) => record.measurementDate >= from && record.id !== latest.id,
  );

  return base ? { delta: latest.weightKg - base.weightKg, since: base.measurementDate } : null;
}
