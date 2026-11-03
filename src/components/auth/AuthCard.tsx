import Image from 'next/image';
import type { ReactNode } from 'react';

/**
 * Tarjeta de las pantallas públicas (login y registro), como en el Figma:
 * tarjeta blanca centrada sobre el fondo crema, con el logo arriba.
 */
export function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-navy-100 bg-white px-6 pb-7 pt-8 text-navy-900 shadow-card">
      <Image
        src="/logo.png"
        alt="PawLife"
        width={90}
        height={80}
        priority
        className="mx-auto h-20 w-auto"
      />

      <h1 className="mt-4 text-center font-display text-[28px] font-semibold leading-tight">
        {title}
      </h1>
      <p className="mt-1.5 text-center text-sm text-navy-500">{subtitle}</p>

      <div className="mt-6">{children}</div>
    </div>
  );
}
