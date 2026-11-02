'use client';

import { useState } from 'react';
import type { InputPasswordProps } from '@/components/types';

/** Campo de contraseña, con opción de ver/ocultar. */
export function InputPassword({
    label,
    name,
    value,
    onChange,
    placeholder,
    error,
    required = false,
    toggleable = true,
}: InputPasswordProps) {
    const [visible, setVisible] = useState(false);
    const errorId = `${name}-error`;

    return (
    <div className="space-y-1">
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
        <div className="relative">
        <input
            id={name}
            name={name}
            type={visible ? 'text' : 'password'}
            value={value}
            placeholder={placeholder}
            required={required}
            onChange={(event) => onChange(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`w-full rounded-md border px-3 py-2 pr-16 text-sm outline-none focus:ring-2 ${
            error
                ? 'border-red-400 focus:ring-red-200'
                : 'border-gray-300 focus:border-gray-400 focus:ring-gray-200'
            }`}
        />
        {toggleable && (
            <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-gray-700"
            >
            {visible ? 'Ocultar' : 'Ver'}
            </button>
        )}
        </div>
        {error && (
        <p id={errorId} className="text-xs text-red-600">
            {error}
        </p>
        )}
    </div>
    );
}
