import { glassPanel } from '@/components/agenda/styles';
import { Backdrop } from '@/components/layout/Backdrop';

/**
 * Layout de las pantallas públicas (login y registro).
 *
 * Reproduce el fondo del Figma: la decoración y el panel de vidrio de
 * 943 x 630 con la tarjeta centrada encima.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-cream-100 px-4 py-10 dark:bg-navy-900 md:py-14">
      <Backdrop />

      <div className={`relative z-10 flex w-full max-w-[943px] items-center justify-center md:min-h-[630px] md:px-4 md:py-4 ${glassPanel}`}>
        {children}
      </div>
    </main>
  );
}
