
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MedicationsMenu } from './MedicationsMenu';
import { UserMenu } from './UserMenu';
import { MobileDrawer } from './MobileDrawer';
import type { NavbarProps } from '@/components/types';
import { useTheme } from '@/hooks/useTheme';
import { isLinkActive, linksFor } from './nav-links';

export function Navbar({ user, onLogout }: NavbarProps) {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className="border-b border-navy-100 bg-cream-50">
        <nav className="mx-auto flex h-[73px] max-w-[1280px] items-center gap-6 px-6">
          <Link href="/feed" className="shrink-0" aria-label="PawLife, ir al inicio">
            <Image
              src="/logo.png"
              alt="PawLife"
              width={56}
              height={50}
              priority
              className="h-[42px] w-auto"
            />
          </Link>

          <ul className="hidden flex-1 items-center justify-center gap-7 lg:flex">
            {linksFor(user).map(({ label, href, menu }) => {
              const active = isLinkActive(pathname, href);

              if (menu === 'medications') {
                return (
                  <li key={label}>
                    <MedicationsMenu user={user} label={label} active={active} />
                  </li>
                );
              }

              return (
                <li key={label}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`block border-b-2 pb-1 text-[15px] transition-colors ${
                      active
                        ? 'border-gold-500 font-medium text-navy-900'
                        : 'border-transparent text-navy-500 hover:text-navy-900'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto hidden shrink-0 lg:block">
            <UserMenu user={user} onLogout={onLogout} />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={drawerOpen}
            aria-haspopup="dialog"
            className="ml-auto rounded-lg p-2 text-navy-900 hover:bg-navy-50 lg:hidden"
          >
            <MenuIcon />
          </button>
        </nav>
      </header>

      <MobileDrawer
        open={drawerOpen}
        user={user}
        isDark={isDark}
        onClose={closeDrawer}
        onToggleTheme={toggleTheme}
        onLogout={onLogout}
      />
    </>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
