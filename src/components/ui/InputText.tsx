'use client';

import type { InputTextProps } from '@/components/types';

/**
 * Texto con etiqueta, ayuda y error.
 * onChange entrega el valor ya extraído, no el evento.
 *
 * La etiqueta hereda el color del contenedor (no lo fija) para que el mismo
 * campo sirva sobre la tarjeta navy del login y sobre la blanca del registro.
 */
export function InputText({
    label,
    name,
    value,
    onChange,
    placeholder,
    error,
    hint,
    type = 'text',
    required = false,
}: InputTextProps) {
    const errorId = `${name}-error`;
    const hintId = `${name}-hint`;

    return (
    <div className="space-y-1.5">
        <label htmlFor={name} className="block text-sm font-semibold">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
        <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none placeholder:text-navy-300 focus:ring-2 ${
            error
            ? 'border-red-400 focus:ring-red-100'
            : 'border-navy-100 focus:border-navy-300 focus:ring-navy-100'
        }`}
        />
        {hint && !error && (
        <p id={hintId} className="text-xs opacity-60">
            {hint}
        </p>
        )}
        {error && (
        <p id={errorId} className="text-xs text-red-500">
            {error}
        </p>
        )}
    </div>
    );
}
