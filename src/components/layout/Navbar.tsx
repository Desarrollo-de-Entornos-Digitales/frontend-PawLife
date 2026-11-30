'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserMenu } from './UserMenu';
import type { NavbarProps } from '@/components/types';

/**
 * Barra superior de la zona privada, como en el Figma: fondo claro, el logo a
 * la izquierda, los enlaces de sección al centro con el activo subrayado en
 * dorado, y el usuario a la derecha.
 *
 * El enlace de Vacunas está en el prototipo pero todavía no tiene pantalla
 * propia, así que se muestra apagado y sin enlace, en vez de llevar a un 404.
 */
const LINKS: { label: string; href?: string }[] = [
  { label: 'Mis mascotas', href: '/feed' },
  { label: 'Citas', href: '/appointments' },
  { label: 'Vacunas' },
  { label: 'Recordatorios', href: '/reminders' },
];

export function Navbar({ user, onLogout }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="border-b border-navy-100 bg-cream-50">
      <nav className="mx-auto flex h-[73px] max-w-[1280px] items-center gap-6 px-6">
        <Link href="/feed" className="shrink-0" aria-label="PawLife, ir al inicio">
          <Image src="/logo.png" alt="PawLife" width={56} height={50} priority className="h-[42px] w-auto" />
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-7 md:flex">
          {LINKS.map(({ label, href }) => {
            const active = href !== undefined && pathname.startsWith(href);

            if (href === undefined) {
              return (
                <li key={label}>
                  <span
                    aria-disabled="true"
                    title="Pantalla pendiente"
                    className="cursor-default text-[15px] text-navy-300"
                  >
                    {label}
                  </span>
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

        <div className="ml-auto shrink-0 md:ml-0">
          <UserMenu user={user} onLogout={onLogout} />
        </div>
      </nav>
    </header>
  );
}
