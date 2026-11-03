'use client';

import type { InputSelectProps } from '@/components/types';

/**
 * Selector con etiqueta y error, con el mismo aspecto que InputText.
 * onChange entrega el valor ya extraído, no el evento.
 */
export function InputSelect({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  error,
  required = false,
}: InputSelectProps) {
  const errorId = `${name}-error`;

  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-semibold">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:ring-2 ${
          error
            ? 'border-red-400 focus:ring-red-100'
            : 'border-navy-100 focus:border-navy-300 focus:ring-navy-100'
        } ${value === '' ? 'text-navy-300' : ''}`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-navy-900">
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
