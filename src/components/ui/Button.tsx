'use client';

import type { ButtonProps } from '@/components/types';

/**
 * Botón base. No sabe nada del negocio: todo entra por props.
 * variant define el estilo, loading muestra el spinner y lo deshabilita.
 *
 * El radio completo (pastilla) y la variante `cream` vienen del componente
 * "Botón" del Figma, que se usa igual en login, registro y el resto de la app.
 */
const VARIANTS: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-navy-900 text-cream-100 hover:bg-navy-700 disabled:bg-navy-300',
  secondary: 'bg-gold-500 text-navy-900 hover:bg-gold-600 disabled:bg-gold-100 disabled:text-navy-300',
  outline: 'border border-navy-300 text-navy-900 hover:bg-navy-50 disabled:text-navy-300',
  cream: 'bg-cream-100 text-navy-900 hover:bg-cream-200 disabled:bg-cream-300 disabled:text-navy-300',
};

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  onClick,
}: ButtonProps) {
  // Mientras carga no debe poder volver a pulsarse.
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed ${
        fullWidth ? 'w-full' : ''
      } ${VARIANTS[variant]}`}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
