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
    hint,
    required = false,
    toggleable = true,
}: InputPasswordProps) {
    const [visible, setVisible] = useState(false);
    const errorId = `${name}-error`;
    const hintId = `${name}-hint`;

    return (
    <div className="space-y-1.5">
        <label htmlFor={name} className="block text-sm font-semibold">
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
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            className={`w-full rounded-md border bg-white px-3.5 py-2.5 pr-11 text-sm text-navy-900 outline-none placeholder:text-navy-300 focus:ring-2 ${
            error
                ? 'border-red-400 focus:ring-red-100'
                : 'border-navy-100 focus:border-navy-300 focus:ring-navy-100'
            }`}
        />
        {toggleable && (
            <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-500 transition-colors hover:text-navy-900"
            >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
            </button>
        )}
        </div>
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

/** Ojo abierto: la contraseña está oculta y se puede mostrar. */
function EyeIcon() {
    return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
    );
}

/** Ojo tachado: la contraseña está visible y se puede ocultar. */
function EyeOffIcon() {
    return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.9M6.2 6.2A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4.2-.9" />
        <path d="m2 2 20 20" />
        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
    );
}
