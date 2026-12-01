import { badge, rowBox } from '@/components/agenda/styles';
import { formatDay } from '@/lib/day';
import { formatDelta, formatKg, type WeightEntry } from './weight-display';

/** Fila del historial: fecha, peso y la diferencia contra el registro anterior. */
export function WeightRow({ entry }: { entry: WeightEntry }) {
  const { record, delta } = entry;
  const rounded = delta === null ? null : Math.round(delta * 100) / 100;

  return (
    <li className={`${rowBox} flex items-center gap-4`}>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-base font-medium leading-6">{formatDay(record.measurementDate)}</h3>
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
