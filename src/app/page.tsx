import Link from "next/link";

/**
 * Página raíz (landing) en src/app/page.tsx.
 *
 * Por ahora es un punto de entrada mínimo hacia login y registro. Cuando
 * Sofía tenga listas las rutas (auth) y el AuthGuard, aquí se puede redirigir
 * directo al feed si hay sesión, o a /login si no la hay.
 */
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">PawLife</h1>
        <p className="text-base text-gray-500">
          La información de tus mascotas en un solo lugar.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/login"
          className="rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white"
        >
          Iniciar sesión
        </Link>
        <Link
          href="/register"
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium"
        >
          Crear cuenta
        </Link>
      </div>
    </main>
  );
}
