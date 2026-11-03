import Image from 'next/image';
import type { ReactNode } from 'react';

/**
 * Tarjeta de las pantallas públicas, tal como está en el Figma.
 *
 * En el prototipo el login va sobre una tarjeta navy con botón crema y el
 * registro sobre una tarjeta blanca con botón navy, así que el tono entra
 * por prop. El color del texto se define aquí una sola vez y los campos lo
 * heredan, en vez de que cada uno fije el suyo.
 */
export function AuthCard({
  tone,
  title,
  subtitle,
  children,
}: {
  tone: 'navy' | 'white';
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const dark = tone === 'navy';

  return (
    <div
      className={`w-full max-w-[420px] rounded-xl px-6 pb-7 pt-8 shadow-card ${
        dark ? 'bg-navy-900 text-cream-100' : 'border border-navy-100 bg-white text-navy-900'
      }`}
    >
      <PawLifeLogo dark={dark} />

      <h1 className="mt-4 text-center font-display text-[28px] font-semibold leading-tight">
        {title}
      </h1>
      <p className={`mt-1.5 text-center text-sm ${dark ? 'text-navy-100' : 'text-navy-500'}`}>
        {subtitle}
      </p>

      <div className="mt-6">{children}</div>
    </div>
  );
}

/**
 * Logotipo de PawLife.
 *
 * Hay dos versiones del mismo logo porque el prototipo lo usa sobre los dos
 * fondos: la navy para la tarjeta oscura del login y la normal para la
 * tarjeta blanca del registro.
 */
function PawLifeLogo({ dark }: { dark: boolean }) {
  return (
    <Image
      src={dark ? '/logo-cream.png' : '/logo.png'}
      alt="PawLife"
      width={90}
      height={80}
      priority
      className="mx-auto h-20 w-auto"
    />
  );
}
