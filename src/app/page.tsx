import Image from 'next/image';
import Link from 'next/link';
import { glassPanel } from '@/components/agenda/styles';
import { Backdrop } from '@/components/layout/Backdrop';

/**
 * Página raíz (landing) en src/app/page.tsx.
 *
 * Es el punto de entrada hacia login y registro. Usa el mismo fondo y la
 * misma tarjeta que esas dos pantallas, para que la entrada a la aplicación
 * se vea de una sola pieza.
 */
export default function HomePage() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-cream-100 px-4 py-10 dark:bg-navy-900 md:py-14">
      <Backdrop />

      {/* Panel translúcido, igual que en login y registro. */}
      <div className={`relative z-10 flex w-full max-w-[943px] items-center justify-center md:min-h-[630px] md:px-4 ${glassPanel}`}>
        <div className="w-full max-w-[420px] rounded-xl border border-navy-100 bg-white px-6 pb-8 pt-9 text-center shadow-card">
          <h1>
            <Image
              src="/logo.png"
              alt="PawLife"
              width={113}
              height={100}
              priority
              className="mx-auto h-[100px] w-auto"
            />
          </h1>

          <p className="mt-5 text-[15px] text-navy-500">
            La información de tus mascotas en un solo lugar.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="rounded-full bg-navy-900 px-6 py-2.5 text-[15px] font-semibold text-cream-100 transition-colors hover:bg-navy-700"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-navy-300 px-6 py-2.5 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-navy-50"
            >
              Crear cuenta
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
