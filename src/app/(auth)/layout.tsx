import { AuthBackdrop } from '@/components/auth/AuthBackdrop';

/**
 * Layout de las pantallas públicas (login y registro).
 *
 * Reproduce el fondo del Figma: el resplandor dorado, el panel translúcido
 * y las ilustraciones decorativas. La tarjeta va centrada encima.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-10">
      <AuthBackdrop />

      {/* Panel translúcido: en el Figma mide 940 x 630 y la tarjeta va encima. */}
      <div className="relative z-10 flex w-full max-w-[940px] items-center justify-center rounded-xl border border-white/60 bg-white/30 px-4 py-14 backdrop-blur-[2px] sm:py-16">
        {children}
      </div>
    </main>
  );
}
