'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar } from '@/components/ui';
import type { User } from '@/types/auth';

export interface MobileDrawerProps {
  open: boolean;
  user: User;
  isDark: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onLogout: () => void;
}

const LINKS: { label: string; href: string }[] = [
  { label: 'Mis mascotas', href: '/feed' },
];

/**
 * Cajón lateral móvil del feed (296 px, entra desde la derecha en 300 ms).
 * Se cierra al tocar el fondo negro al 45 % o al presionar Escape.
 */
export function MobileDrawer({
  open,
  user,
  isDark,
  onClose,
  onToggleTheme,
  onLogout,
}: MobileDrawerProps) {
  const pathname = usePathname();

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
      className={`fixed inset-0 z-50 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Fondo atenuado negro al 45 % */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity duration-300 ease-[var(--ease-drawer)] ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel lateral de 296 px */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`absolute right-0 top-0 flex h-full w-[296px] flex-col border-l border-navy-100 bg-white text-navy-900 shadow-card-hover transition-transform duration-300 ease-[var(--ease-drawer)] dark:border-navy-300 dark:bg-navy-900 dark:text-cream-100 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4 dark:border-navy-700">
          <div className="flex items-center gap-3">
            <Avatar name={user.name} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-navy-900 dark:text-cream-100">
                {user.name}
              </p>
              <p className="truncate text-xs text-navy-500 dark:text-navy-100">
                {user.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="rounded-lg p-1.5 text-navy-500 transition-colors hover:bg-navy-50 hover:text-navy-900 dark:text-navy-100 dark:hover:bg-navy-700"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="flex-1 space-y-1 px-4 py-5">
          {LINKS.map(({ label, href }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                  active
                    ? 'bg-gold-100 text-navy-900'
                    : 'text-navy-700 hover:bg-navy-50 dark:text-cream-100 dark:hover:bg-navy-700'
                }`}
              >
                {label}
              </Link>
            );
          })}

          <div className="my-3 border-t border-navy-100 pt-3 dark:border-navy-700">
            <div className="flex items-center justify-between rounded-lg px-3 py-2.5">
              <span className="flex items-center gap-2 text-sm font-medium text-navy-700 dark:text-cream-100">
                <MoonIcon />
                Modo oscuro
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label="Cambiar modo oscuro"
                onClick={onToggleTheme}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ease-[var(--ease-out-strong)] ${
                  isDark ? 'bg-gold-500' : 'bg-navy-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ease-[var(--ease-out-strong)] ${
                    isDark ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </nav>

        <div className="border-t border-navy-100 p-4 dark:border-navy-700">
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 dark:text-red-300 dark:hover:bg-navy-700"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}
