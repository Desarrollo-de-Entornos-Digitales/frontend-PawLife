/**
 * Fechas «de calendario» (sin hora), como las guarda el backend: '2026-05-14'.
 *
 * Por qué existe: new Date('2026-05-14') se interpreta como medianoche UTC, y en
 * Colombia (UTC-5) eso se ve como el 13 de mayo. Aquí la fecha se arma con
 * año, mes y día locales, así que nunca se corre un día.
 */

const LOCALE = 'es-CO';

const pad = (value: number) => String(value).padStart(2, '0');

// es-CO escribe «14 de may de 2026»: el mes se pide solo para armar la fecha
// sin los «de», como aparece en el Figma.
const shortMonth = (date: Date) => date.toLocaleDateString(LOCALE, { month: 'short' }).replace('.', '');

/** 'AAAA-MM-DD' de una fecha, en hora local. */
export function toDay(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Hoy, como 'AAAA-MM-DD'. */
export function today(): string {
  return toDay(new Date());
}

/** '2026-05-14' (o con hora, '2026-05-14T00:00:00Z') → Date local a medianoche. */
export function parseDay(day: string): Date {
  const [year, month, date] = day.slice(0, 10).split('-').map(Number);
  return new Date(year, month - 1, date);
}

/** Suma (o resta) días a un 'AAAA-MM-DD'. */
export function addDays(day: string, amount: number): string {
  const date = parseDay(day);
  date.setDate(date.getDate() + amount);
  return toDay(date);
}

/** '2026-05-14' → '14 may 2026', como en el Figma. Devuelve '—' si no hay fecha. */
export function formatDay(day: string | null | undefined): string {
  if (!day) return '—';
  const date = parseDay(day);
  if (Number.isNaN(date.getTime())) return '—';
  return `${date.getDate()} ${shortMonth(date)} ${date.getFullYear()}`;
}

/** '2026-05-14' → '14 de mayo de 2026'. */
export function formatDayLong(day: string | null | undefined): string {
  if (!day) return '—';
  const date = parseDay(day);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Días de calendario entre dos 'AAAA-MM-DD' (positivo si `to` es posterior). */
export function daysBetween(from: string, to: string): number {
  return Math.round((parseDay(to).getTime() - parseDay(from).getTime()) / 86_400_000);
}

/** '2026-05-14' → '14 may'. Para rangos y ejes de la gráfica. */
export function formatDayShort(day: string): string {
  const date = parseDay(day);
  return `${date.getDate()} ${shortMonth(date)}`;
}
