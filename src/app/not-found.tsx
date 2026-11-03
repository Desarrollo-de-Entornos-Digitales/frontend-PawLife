import Link from 'next/link';

/** Pantalla 404 Not Found ("no encontrado"): ruta que no existe. */
    export default function NotFound() {
return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-sm font-medium text-navy-500">Error 404</p>
        <h1 className="text-2xl font-bold tracking-tight text-navy-900">Esta página no existe</h1>
        <Link href="/feed" className="rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-cream-100">
        Ir al feed
        </Link>
    </main>
    );
} 
