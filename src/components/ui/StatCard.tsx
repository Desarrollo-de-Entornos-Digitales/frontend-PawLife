import type { ReactNode } from 'react';

const TONES = {
  gold: 'bg-gold-100 text-gold-600',
  green: 'bg-green-100 text-green-600',
  red: 'bg-red-100 text-red-600',
  navy: 'bg-navy-50 text-navy-700',
} as const;

/**
 * Tarjeta de estadística («Vacunas al día», «Peso actual»…): ícono de color,
 * etiqueta, valor grande y una línea de apoyo. Solo recibe props.
 */
export function StatCard({
  icon,
  tone,
  label,
  value,
  caption,
}: {
  icon: ReactNode;
  tone: keyof typeof TONES;
  label: string;
  value: string;
  caption?: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-lg bg-white p-4 text-navy-900 shadow-card">
      <span
        aria-hidden="true"
        className={`flex size-12 shrink-0 items-center justify-center rounded-full ${TONES[tone]}`}
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-xs leading-[18px] text-navy-500">{label}</span>
        <span className="truncate font-display text-2xl font-medium leading-8">{value}</span>
        {caption && <span className="truncate text-xs leading-[18px] text-navy-500">{caption}</span>}
      </div>
    </div>
  );
}
