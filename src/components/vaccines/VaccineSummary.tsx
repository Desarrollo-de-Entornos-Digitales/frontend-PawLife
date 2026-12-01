import { StatCard } from '@/components/ui';
import { formatDay } from '@/lib/day';
import type { Vaccine } from '@/types/vaccine';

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

const CheckIcon = (
  <svg {...SVG}>
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 12.2l2.6 2.6L16 9.4" />
  </svg>
);
const ClockIcon = (
  <svg {...SVG}>
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2" />
  </svg>
);
const AlertIcon = (
  <svg {...SVG}>
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7.5v5M12 16h.01" />
  </svg>
);

/** Las tres tarjetas de arriba: al día, próxima dosis y vencidas. */
export function VaccineSummary({
  total,
  upToDate,
  overdue,
  next,
}: {
  total: number;
  upToDate: number;
  overdue: number;
  next: Vaccine | null;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-3 md:gap-4">
      <StatCard
        icon={CheckIcon}
        tone="green"
        label="Vacunas al día"
        value={`${upToDate} de ${total}`}
        caption={total === 0 ? 'Aún sin vacunas' : 'Aplicadas o con dosis vigente'}
      />
      <StatCard
        icon={ClockIcon}
        tone="gold"
        label="Próxima dosis"
        value={next ? formatDay(next.nextDoseDate) : 'Sin programar'}
        caption={next ? next.name : 'No hay dosis por venir'}
      />
      <StatCard
        icon={AlertIcon}
        tone="red"
        label="Vencidas"
        value={String(overdue)}
        caption={overdue > 0 ? 'Agenda el refuerzo' : 'Ninguna vencida'}
      />
    </div>
  );
}
