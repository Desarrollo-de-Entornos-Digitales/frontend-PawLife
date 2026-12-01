'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MedicationsPicker } from '@/components/medications/MedicationsPicker';
import { Avatar } from '@/components/ui';
import type { User } from '@/types/auth';
import { isLinkActive, linksFor } from './nav-links';

export interface MobileDrawerProps {
  open: boolean;
  user: User;
  isDark?: boolean;
  onClose: () => void;
  onToggleTheme?: () => void;
  onLogout: () => void;
}

export function MobileDrawer({
  open,
  user,
  isDark = false,
  onClose,
  onToggleTheme,
  onLogout,
}: MobileDrawerProps) {
  const pathname = usePathname();
  const [medicationsOpen, setMedicationsOpen] = useState(false);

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
      className={`fixed inset-0 z-50 lg:hidden ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`absolute right-0 top-0 flex h-full w-[296px] flex-col border-l border-navy-100 bg-white text-navy-900 shadow-card-hover transition-transform duration-300 dark:border-navy-300 dark:bg-navy-900 dark:text-cream-100 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4 dark:border-navy-300">
          <div className="flex items-center gap-3">
            <Avatar name={user.name} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="truncate text-xs text-navy-500 dark:text-navy-100">
                {user.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="rounded-lg p-2 text-navy-500 hover:bg-navy-50 dark:text-navy-100 dark:hover:bg-navy-700"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 py-5">
          {linksFor(user).map(({ label, href, menu }) => {
            const active = isLinkActive(pathname, href);

            if (menu === 'medications') {
              return (
                <div key={href}>
                  <button
                    type="button"
                    onClick={() => setMedicationsOpen((value) => !value)}
                    aria-expanded={medicationsOpen}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
                      active
                        ? 'bg-gold-100 text-navy-900 dark:bg-navy-700 dark:text-cream-100'
                        : 'text-navy-700 hover:bg-navy-50 dark:text-cream-100 dark:hover:bg-navy-700'
                    }`}
                  >
                    {label}
                    <span aria-hidden="true">{medicationsOpen ? '−' : '+'}</span>
                  </button>
                  {open && medicationsOpen && (
                    <div className="ml-3 mt-1 border-l border-navy-100 pl-1 dark:border-navy-500">
                      <MedicationsPicker
                        user={user}
                        inDrawer
                        onNavigate={() => {
                          setMedicationsOpen(false);
                          onClose();
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                  active
                    ? 'bg-gold-100 text-navy-900 dark:bg-navy-700 dark:text-cream-100'
                    : 'text-navy-700 hover:bg-navy-50 dark:text-cream-100 dark:hover:bg-navy-700'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-navy-100 p-4 dark:border-navy-300">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-navy-700 hover:bg-navy-50 dark:text-cream-100 dark:hover:bg-navy-700"
            >
              <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-100"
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

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
