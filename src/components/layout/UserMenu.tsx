'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui';
import type { UserMenuProps } from '@/components/types';

/**
 * Menú del usuario. Recibe `onLogout` por props: no llama a useAuth,
 * así el componente queda reutilizable y sin lógica de negocio.
 */
export function UserMenu({ user, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-navy-50"
      >
        <Avatar name={user.name} size="sm" />
        <span className="hidden text-sm text-navy-700 sm:inline">{user.name}</span>
        <ChevronDown />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-2 w-56 rounded-md border border-navy-100 bg-white py-1 shadow-card-hover"
        >
          <div className="border-b border-navy-50 px-3 py-2">
            <p className="truncate text-sm font-medium text-navy-900">{user.name}</p>
            <p className="truncate text-xs text-navy-500">{user.email}</p>
            <p className="mt-1 text-xs text-navy-300">Rol: {user.role.name}</p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={onLogout}
            className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-cream-100"
          >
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
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden text-navy-500 sm:block">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
