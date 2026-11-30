/** Fechas de citas y recordatorios, escritas como en el Figma (hora local). */

const LOCALE = 'es-CO';

/** '10:00 a. m.' */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' });
}

/** '4 de diciembre' */
export function formatDayMonth(date: Date): string {
  return date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long' });
}

/** '4 de diciembre de 2026' */
export function formatLongDate(date: Date): string {
  return date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** 'Viernes 4 de diciembre' */
export function formatWeekdayDate(date: Date): string {
  return capitalize(
    date.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''),
  );
}

/** 'Diciembre 2026' */
export function formatMonthTitle(date: Date): string {
  return `${capitalize(date.toLocaleDateString(LOCALE, { month: 'long' }))} ${date.getFullYear()}`;
}

/** '10:00' o '3:30', para los eventos del calendario. */
export function formatShortClock(date: Date): string {
  return `${date.getHours() % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

/** Primer día del mes que está `amount` meses más adelante (o atrás). */
export function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}

/** Los siete días, de lunes a domingo, de la semana de `date`. */
export function weekDays(date: Date): Date[] {
  const monday = addDays(date, -((date.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

/** Las semanas que hacen falta para pintar el mes completo. */
export function monthWeeks(date: Date): Date[][] {
  const weeks: Date[][] = [];
  let day = weekDays(addMonths(date, 0))[0];
  const nextMonth = addMonths(date, 1);

  while (day < nextMonth) {
    weeks.push(weekDays(day));
    day = addDays(day, 7);
  }

  return weeks;
}

/** '30 de noviembre al 6 de diciembre', o '7 al 13 de diciembre'. */
export function formatWeekTitle(days: Date[]): string {
  const [first, last] = [days[0], days[days.length - 1]];
  const start = first.getMonth() === last.getMonth() ? String(first.getDate()) : formatDayMonth(first);
  return `${start} al ${formatDayMonth(last)}`;
}

const pad = (value: number) => String(value).padStart(2, '0');

/** Valor para <input type="date">: 'AAAA-MM-DD' en hora local. */
export function toDateInput(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Valor para <input type="time">: 'HH:mm'. */
export function toTimeInput(date: Date): string {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Une los dos campos en una fecha local. Devuelve null si no es válida. */
export function fromInputs(day: string, time: string): Date | null {
  if (!day || !time) return null;
  const date = new Date(`${day}T${time}`);
  return Number.isNaN(date.getTime()) ? null : date;
}
