'use client';

import type { InputTextProps } from '@/components/types';

/**
 * Texto con etiqueta y error.
 * onChange entrega el valor ya extraído, no el evento.
 */
export function InputText({
    label,
    name,
    value,
    onChange,
    placeholder,
    error,
    required = false,
}: InputTextProps) {
    const errorId = `${name}-error`;

    return (
    <div className="space-y-1">
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
        <input
        id={name}
        name={name}
        type="text"
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 ${
            error
            ? 'border-red-400 focus:ring-red-200'
            : 'border-gray-300 focus:border-gray-400 focus:ring-gray-200'
        }`}
        />
        {error && (
        <p id={errorId} className="text-xs text-red-600">
            {error}
        </p>
        )}
    </div>
    );
}
