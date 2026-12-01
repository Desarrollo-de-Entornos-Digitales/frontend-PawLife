'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui';
import { isTokenValid } from '@/lib/session';
import { useSessionStore } from '@/store/session.store';

/**
 * Protege las rutas privadas: si no hay sesión válida, manda al login.
 * Mientras se restaura la sesión muestra placeholders, para no parpadear.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const hasHydrated = useSessionStore((s) => s.hasHydrated);
    // Selector que devuelve un booleano: el componente solo se vuelve a
    // renderizar cuando cambia la respuesta, no con cada cambio del store.
    const isAuthenticated = useSessionStore((s) => isTokenValid(s.token));

    useEffect(() => {
        if (!hasHydrated || isAuthenticated) return;
        // Token ausente o vencido: se limpia para que no quede basura guardada.
        useSessionStore.getState().clearSession();
        router.replace('/login');
    }, [hasHydrated, isAuthenticated, router]);

    if (!hasHydrated) {
        return (
            <div className="mx-auto max-w-5xl space-y-3 p-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-40 w-full" />
            </div>
        );
    }

    if (!isAuthenticated) return null;

    return <>{children}</>;
}

