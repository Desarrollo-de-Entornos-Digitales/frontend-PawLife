'use client';

import type { RoleName } from '@/types/auth';

const OPTIONS: { value: RoleName; label: string }[] = [
  { value: 'owner', label: 'Dueño' },
  { value: 'veterinarian', label: 'Veterinario' },
];

/**
 * Control segmentado para elegir cómo se entra: dueño o veterinario.
 *
 * El rol no lo decide este control: lo define la cuenta en el backend.
 * Son dos radios nativos, así que funciona con teclado (flechas) y lectores.
 */
export function RoleSelector({
  value,
  onChange,
  disabled = false,
}: {
  value: RoleName;
  onChange: (role: RoleName) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset disabled={disabled}>
      <legend className="mb-1.5 text-sm font-semibold text-navy-900">Entrar como</legend>

      <div className="relative grid grid-cols-2 rounded-full bg-navy-50 p-1">
        {/* La pastilla blanca se desliza hasta la opción elegida. */}
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-card transition-transform duration-200 ease-out-strong motion-reduce:transition-none ${
            value === 'veterinarian' ? 'translate-x-full' : 'translate-x-0'
          }`}
        />

        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className="relative z-10 flex min-h-11 cursor-pointer items-center justify-center rounded-full px-2 text-center text-sm font-medium text-navy-500 transition-[color,scale] duration-150 ease-out-strong has-checked:text-navy-900 has-focus-visible:outline-2 has-focus-visible:outline-gold-500 active:scale-[0.97]"
          >
            <input
              type="radio"
              name="login-role"
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
