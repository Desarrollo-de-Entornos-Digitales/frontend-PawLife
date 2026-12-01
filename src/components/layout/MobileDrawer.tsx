'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Switch } from '@/components/ui/Switch';
import { useTheme } from '@/hooks/useTheme';
import type { User } from '@/types/auth';
import { initials, LogoutIcon, MoonIcon, roleLabel } from './menu-parts';
import { isLinkActive, linksFor } from './nav-links';

export interface MobileDrawerProps {
  open: boolean;
  user: User;
  onClose: () => void;
  onLogout: () => void;
}

const ROW = 'flex w-full items-center gap-3 px-3 py-3 text-left text-sm transition-colors';

/** Menú móvil: enlaces, identidad, modo oscuro y cerrar sesión. */
export function MobileDrawer({ open, user, onClose, onLogout }: MobileDrawerProps) {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-50 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity duration-200 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`absolute right-0 top-0 flex h-full w-[296px] flex-col overflow-y-auto bg-white text-navy-900 shadow-card-hover transition-[translate] duration-300 ease-drawer dark:bg-navy-900 dark:text-white ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end px-3 py-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="rounded-lg p-2 hover:bg-navy-50 dark:hover:bg-navy-700"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="border-b border-navy-100 pb-3 dark:border-white/20">
          {linksFor(user).map(({ label, href }) => {
            const active = isLinkActive(pathname, href);

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                className={`block px-5 py-3 text-base font-medium transition-colors ${
                  active
                    ? 'bg-gold-100 text-navy-900'
                    : 'hover:bg-navy-50 dark:hover:bg-navy-700'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 px-5 py-4">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs text-cream-100 dark:bg-white dark:text-navy-900"
          >
            {initials(user.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs text-navy-500 dark:text-[#edf2f4]">{user.email}</p>
            <span className="mt-1 inline-block rounded-full bg-gold-100 px-3 py-[3px] text-xs leading-[18px] text-navy-900">
              {roleLabel(user.role?.name)}
            </span>
          </div>
        </div>

        <div className="px-2 pb-4">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={toggleTheme}
            className={`${ROW} rounded-lg hover:bg-navy-50 dark:hover:bg-navy-700`}
          >
            <MoonIcon />
            <span className="flex-1">Modo oscuro</span>
            <Switch on={isDark} />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className={`${ROW} rounded-lg text-red-600 hover:bg-red-100 dark:text-[#ffb3b3] dark:hover:bg-navy-700`}
          >
            <LogoutIcon />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
