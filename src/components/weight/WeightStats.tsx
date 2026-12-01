import { StatCard } from '@/components/ui';
import { formatDay } from '@/lib/day';
import type { WeightRecord } from '@/types/weight';
import { change30Days, formatDelta, formatKg, latestRecord, type IdealRange } from './weight-display';

const SVG = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

const ScaleIcon = (
  <svg {...SVG}>
    <path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 9a4 4 0 0 1 8 0M12 9l1.5-1.5" />
  </svg>
);
const TrendIcon = (
  <svg {...SVG}>
    <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />
  </svg>
);
const TargetIcon = (
  <svg {...SVG}>
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
  </svg>
);

/**
 * Peso actual, cambio en 30 días y rango ideal.
 *
 * El rango ideal no existe en el backend (no hay entidad ni campo para eso).
 * En vez de inventarlo, la tarjeta dice «Sin definir» y, cuando el backend lo
 * entregue, basta pasar `ideal` para que aparezca aquí y en la gráfica.
 */
export function WeightStats({ records, ideal }: { records: WeightRecord[]; ideal: IdealRange | null }) {
  const latest = latestRecord(records);
  const change = change30Days(records);

  return (
    <div className="grid gap-3 md:grid-cols-3 md:gap-4">
      <StatCard
        icon={ScaleIcon}
        tone="navy"
        label="Peso actual"
        value={latest ? formatKg(latest.weightKg) : '—'}
        caption={latest ? `Medido el ${formatDay(latest.measurementDate)}` : 'Sin registros'}
      />
      <StatCard
        icon={TrendIcon}
        tone="gold"
        label="Cambio en 30 días"
        value={change ? formatDelta(change.delta) : '—'}
        caption={change ? `Desde el ${formatDay(change.since)}` : 'Faltan registros de este mes'}
      />
      <StatCard
        icon={TargetIcon}
        tone="green"
        label="Rango ideal"
        value={ideal ? `${formatKg(ideal.min)} – ${formatKg(ideal.max)}` : 'Sin definir'}
        caption={ideal ? undefined : 'Lo define el veterinario'}
      />
    </div>
  );
}
