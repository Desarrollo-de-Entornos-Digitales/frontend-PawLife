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
