import { badge } from '@/components/agenda/styles';
import { formatDay } from '@/lib/day';
import { formatDelta, formatKg, type WeightEntry } from './weight-display';

/** Fila del historial: fecha, peso y la diferencia contra el registro anterior. */
export function WeightRow({ entry }: { entry: WeightEntry }) {
  const { record, delta } = entry;
  const rounded = delta === null ? null : Math.round(delta * 100) / 100;

  return (
    <li className="flex min-h-[70px] items-center gap-4 rounded-lg bg-white px-4 py-3.5 text-navy-900 shadow-card">
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-sm font-medium leading-5">{formatDay(record.measurementDate)}</h3>
        {rounded === null && <p className="text-sm leading-[22px] text-navy-500">Primer registro</p>}
      </div>

      <span className="font-display text-xl font-medium leading-7">{formatKg(record.weightKg)}</span>

      {rounded !== null && (
        // Sube: ámbar. Baja o se mantiene: gris.
        <span className={`${badge.base} ${rounded > 0 ? badge.warning : badge.neutral}`}>{formatDelta(rounded)}</span>
      )}
    </li>
  );
}
