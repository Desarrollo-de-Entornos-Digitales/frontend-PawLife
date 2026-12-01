import type { ReactNode } from 'react';

const TONES = {
  gold: { icon: 'bg-gold-100 text-gold-600', caption: 'text-gold-600' },
  green: { icon: 'bg-green-100 text-green-600', caption: 'text-green-600' },
  red: { icon: 'bg-red-100 text-red-600', caption: 'text-red-600' },
  navy: { icon: 'bg-navy-50 text-navy-700', caption: 'text-navy-500' },
} as const;

/**
 * Tarjeta de estadística («Vacunas al día», «Peso actual»…), como en el Figma:
 * etiqueta e ícono arriba, el valor grande y una línea de apoyo del color del
 * ícono. Solo recibe props.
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
    <div className="flex min-w-0 flex-col gap-2 rounded-lg bg-white p-5 text-navy-900 shadow-card md:min-h-[160px]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium leading-5 text-navy-500">{label}</span>
        <span
          aria-hidden="true"
          className={`flex size-9 shrink-0 items-center justify-center rounded-full [&_svg]:size-[18px] ${TONES[tone].icon}`}
        >
          {icon}
        </span>
      </div>
      <span className="font-display text-2xl font-semibold leading-10 lg:text-[32px]">{value}</span>
      {caption && <span className={`mt-auto text-xs leading-[18px] ${TONES[tone].caption}`}>{caption}</span>}
    </div>
  );
}
