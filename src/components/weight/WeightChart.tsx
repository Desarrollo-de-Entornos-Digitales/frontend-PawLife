import { formatDayShort, parseDay } from '@/lib/day';
import type { WeightRecord } from '@/types/weight';
import { formatKg, sortAscending, type IdealRange } from './weight-display';

/**
 * «Evolución del peso», dibujada a mano en SVG (sin librería de gráficas, para
 * que quede igual al Figma): banda verde del rango ideal, grilla suave con sus
 * ejes, línea navy con un punto por registro y el último valor en una píldora.
 *
 * Los colores son clases de Tailwind (stroke-navy-900, fill-green-100…), o sea
 * los mismos tokens del resto de la app. Solo recibe props.
 */

const W = 640;
const H = 300;
const M = { top: 44, right: 24, bottom: 40, left: 56 };
const PLOT_W = W - M.left - M.right;
const PLOT_H = H - M.top - M.bottom;
const Y_LINES = 4; // 5 líneas de grilla
const X_LABELS = 4;

export function WeightChart({
  records,
  ideal = null,
}: {
  records: WeightRecord[];
  ideal?: IdealRange | null;
}) {
  const points = sortAscending(records);

  if (points.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-navy-500">No hay registros en este rango.</p>
    );
  }

  // Eje Y: de menor a mayor peso (incluida la banda ideal) con un margen.
  const weights = points.map((point) => point.weightKg);
  const low = Math.min(...weights, ...(ideal ? [ideal.min] : []));
  const high = Math.max(...weights, ...(ideal ? [ideal.max] : []));
  const pad = (high - low) * 0.2 || 1;
  const yMin = low - pad;
  const yMax = high + pad;

  const y = (kg: number) => M.top + PLOT_H - ((kg - yMin) / (yMax - yMin)) * PLOT_H;

  // Eje X: proporcional al tiempo. Con un solo registro, centrado.
  const t0 = parseDay(points[0].measurementDate).getTime();
  const t1 = parseDay(points[points.length - 1].measurementDate).getTime();
  const x = (day: string) =>
    points.length === 1 || t1 === t0
      ? M.left + PLOT_W / 2
      : M.left + ((parseDay(day).getTime() - t0) / (t1 - t0)) * PLOT_W;

  const yTicks = Array.from({ length: Y_LINES + 1 }, (_, i) => yMin + ((yMax - yMin) * i) / Y_LINES);

  // Etiquetas del eje X: hasta cuatro, de entre las fechas reales.
  const labelAt = points.length <= X_LABELS
    ? points
    : Array.from({ length: X_LABELS }, (_, i) => points[Math.round((i * (points.length - 1)) / (X_LABELS - 1))]);

  const line = points
    .map((point, i) => `${i === 0 ? 'M' : 'L'}${x(point.measurementDate).toFixed(1)} ${y(point.weightKg).toFixed(1)}`)
    .join(' ');

  const last = points[points.length - 1];
  const lastX = x(last.measurementDate);
  const lastY = y(last.weightKg);

  // Píldora con el último valor, siempre dentro del dibujo.
  const label = formatKg(last.weightKg);
  const pillW = label.length * 8 + 24;
  const pillX = Math.min(Math.max(lastX - pillW / 2, 4), W - pillW - 4);
  const pillY = lastY - 40 < 4 ? lastY + 14 : lastY - 40;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Evolución del peso: ${points.length} ${points.length === 1 ? 'registro' : 'registros'}, el último de ${label}`}
        className="h-auto w-full"
      >
        {ideal && (
          <rect
            x={M.left}
            y={y(ideal.max)}
            width={PLOT_W}
            height={y(ideal.min) - y(ideal.max)}
            className="fill-green-100"
          />
        )}

        {yTicks.map((tick) => (
          <g key={tick}>
            <line x1={M.left} x2={W - M.right} y1={y(tick)} y2={y(tick)} className="stroke-navy-100" strokeWidth={1} />
            <text x={M.left - 10} y={y(tick) + 4} textAnchor="end" className="fill-navy-500 text-[11px]">
              {tick.toFixed(1)}
            </text>
          </g>
        ))}

        {labelAt.map((point) => (
          <text
            key={point.id}
            x={x(point.measurementDate)}
            y={H - 12}
            textAnchor="middle"
            className="fill-navy-500 text-[11px]"
          >
            {formatDayShort(point.measurementDate)}
          </text>
        ))}

        {points.length > 1 && (
          <path d={line} fill="none" className="stroke-navy-900" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {points.map((point) => (
          <circle
            key={point.id}
            cx={x(point.measurementDate)}
            cy={y(point.weightKg)}
            r={4.5}
            className="fill-white stroke-navy-900"
            strokeWidth={2.5}
          />
        ))}

        <g>
          <rect x={pillX} y={pillY} width={pillW} height={26} rx={13} className="fill-navy-900" />
          <text
            x={pillX + pillW / 2}
            y={pillY + 17.5}
            textAnchor="middle"
            className="fill-cream-100 text-[12px] font-semibold"
          >
            {label}
          </text>
        </g>
      </svg>
    </figure>
  );
}
