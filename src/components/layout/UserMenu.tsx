'use client';

import { useEffect, useRef, useState } from 'react';
import { Switch } from '@/components/ui/Switch';
import type { UserMenuProps } from '@/components/types';
import { useTheme } from '@/hooks/useTheme';
import { initials, LogoutIcon, MoonIcon, roleLabel } from './menu-parts';

const ROW =
  'flex h-[50px] w-full items-center gap-3 px-4 text-left text-sm transition-colors duration-120 hover:bg-navy-50';

/**
 * Menú del usuario: identidad, modo oscuro y cerrar sesión. Recibe `onLogout`
 * por props (no llama a useAuth), así queda reutilizable y sin lógica de negocio.
 * Como la navbar, se ve igual en tema claro y oscuro.
 */
export function UserMenu({ user, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const container = useRef<HTMLDivElement>(null);

  // Se cierra con Escape o al hacer clic fuera, como cualquier menú.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div ref={container} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2.5 rounded-full pr-1 transition-[background-color,scale] duration-160 ease-out-strong hover:bg-navy-50 active:scale-[0.98]"
      >
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-full bg-navy-900 text-xs text-cream-100"
        >
          {initials(user.name)}
        </span>
        <span className="max-w-[160px] truncate text-sm font-medium text-navy-900">{user.name}</span>
        <ChevronDown />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-[280px] origin-top-right overflow-hidden rounded-lg bg-white text-navy-900 shadow-[0_8px_24px_rgb(33_57_67/0.18)] transition-[opacity,scale] duration-150 ease-out-strong starting:scale-95 starting:opacity-0"
        >
          <div className="flex gap-3 border-b border-navy-100 px-4 py-4">
            <span
              aria-hidden="true"
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-navy-900 text-base font-medium text-cream-100"
            >
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="truncate text-xs text-navy-500">{user.email}</p>
              <span className="mt-1.5 inline-block rounded-full bg-gold-100 px-3 py-[5px] text-xs leading-[18px]">
                {roleLabel(user.role?.name)}
              </span>
            </div>
          </div>

          <button type="button" role="menuitemcheckbox" aria-checked={isDark} onClick={toggleTheme} className={ROW}>
            <MoonIcon />
            <span className="flex-1">Modo oscuro</span>
            <Switch on={isDark} />
          </button>

          <button type="button" role="menuitem" onClick={onLogout} className={`${ROW} text-red-600`}>
            <LogoutIcon />
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

/** Flecha del menú, como en el prototipo. */
function ChevronDown() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-navy-900">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
