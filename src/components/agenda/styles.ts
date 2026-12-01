/**
 * Clases compartidas por citas y recordatorios, tomadas del Figma.
 *
 * Las sombras y algunos colores del modo oscuro van escritos a mano en esta
 * carpeta porque todavía no tienen token en globals.css.
 */

const pressable =
  'inline-flex items-center justify-center gap-2 rounded-full transition-[scale,background-color,color,border-color] duration-160 ease-out-strong active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100';

const buttonBase = `${pressable} px-6 py-3 text-[15px] font-semibold leading-5`;

export const buttons = {
  /** Sobre el fondo de la página: en modo oscuro se invierte. */
  primaryOnPage: `${buttonBase} bg-navy-900 text-cream-100 hover:bg-navy-700 dark:bg-cream-100 dark:text-navy-900 dark:hover:bg-cream-200`,
  /** Sobre tarjetas y diálogos blancos: igual en los dos temas. */
  primary: `${buttonBase} bg-navy-900 text-cream-100 hover:bg-navy-700`,
  outline: `${buttonBase} border-[1.5px] border-navy-300 text-navy-900 hover:bg-navy-50`,
  text: `${buttonBase} text-navy-900 hover:bg-navy-50`,
  danger: `${buttonBase} text-red-600 hover:bg-red-100`,
  /** «+ Agregar…», «+ Registrar…»: la acción dorada de los encabezados. */
  gold: `${buttonBase} bg-gold-500 text-navy-900 hover:bg-gold-300 dark:bg-cream-100 dark:hover:bg-cream-200`,
};

/** Panel de vidrio del Figma (943 px de ancho). En móvil no hay panel. */
export const glassPanel =
  'md:rounded-[9px] md:border md:border-white/40 md:bg-white/10 md:backdrop-blur-2xl md:dark:border-navy-300';

export const chip = {
  base: `${pressable} border-[1.5px] px-4 py-[9px] text-sm leading-[22px]`,
  active:
    'border-navy-900 bg-navy-900 text-cream-100 dark:border-white dark:bg-white dark:text-navy-900',
  inactive:
    'border-navy-100 bg-white text-navy-500 hover:border-navy-300 dark:border-navy-300 dark:bg-navy-900 dark:text-white',
  /** Variantes para chips que están dentro de una tarjeta blanca. */
  activeOnCard: 'border-navy-900 bg-navy-900 text-cream-100',
  inactiveOnCard: 'border-navy-100 bg-white text-navy-500 hover:border-navy-300',
};

export const surface =
  'rounded-lg bg-white text-navy-900 shadow-[0_4px_16px_rgb(33_57_67/0.10)]';

export const rowBox =
  'group rounded-md border-[1.5px] border-navy-100 bg-white p-4 transition-colors duration-120 hover:bg-navy-50';

export const badge = {
  base: 'inline-flex w-fit shrink-0 items-center rounded-full px-3 py-[5px] text-xs leading-[18px]',
  // Al pasar el mouse la fila se pinta de navy-50: la insignia pasa a blanco.
  neutral: 'bg-navy-50 text-navy-500 group-hover:bg-white dark:text-[#4f6a77]',
  warning: 'bg-gold-100 text-gold-600 dark:text-[#835b00]',
  success: 'bg-green-100 text-green-600 dark:text-[#00604a]',
  danger: 'bg-red-100 text-red-600',
};

export const pageText = {
  title: 'text-navy-900 dark:text-white',
  secondary: 'text-navy-500 dark:text-[#edf2f4]',
};
