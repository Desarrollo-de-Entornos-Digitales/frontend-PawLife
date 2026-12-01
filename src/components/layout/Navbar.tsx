'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserMenu } from './UserMenu';
import { MobileDrawer } from './MobileDrawer';
import type { NavbarProps } from '@/components/types';
import { isLinkActive, linksFor } from './nav-links';

/** Barra superior: blanca en los dos temas, como en el Figma. */
export function Navbar({ user, onLogout }: NavbarProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="relative z-30 border-b border-navy-100 bg-white">
        <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center gap-6 px-6 md:px-8">
          <Link href="/feed" className="shrink-0" aria-label="PawLife, ir al inicio">
            <Image
              src="/logo.png"
              alt="PawLife"
              width={56}
              height={50}
              priority
              className="h-11 w-auto"
            />
          </Link>

          <ul className="hidden flex-1 items-center justify-center gap-7 md:flex">
            {linksFor(user).map(({ label, href }) => {
              const active = isLinkActive(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`block border-b-[3px] pb-1 text-[15px] font-medium transition-colors lg:text-base ${
                      active
                        ? 'border-gold-500 text-navy-900'
                        : 'border-transparent text-navy-500 hover:text-navy-900'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto hidden shrink-0 md:block">
            <UserMenu user={user} onLogout={onLogout} />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={drawerOpen}
            aria-haspopup="dialog"
            className="ml-auto rounded-lg p-2 text-navy-900 hover:bg-navy-50 md:hidden"
          >
            <MenuIcon />
          </button>
        </nav>
      </header>

      <MobileDrawer open={drawerOpen} user={user} onClose={() => setDrawerOpen(false)} onLogout={onLogout} />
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
