'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui';
import { useSessionStore } from '@/store/session.store';

/**
 * Protege las rutas privadas: si no hay sesión válida, manda al login.
 * Mientras se restaura la sesión muestra placeholders, para no parpadear.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const hasHydrated = useSessionStore((s) => s.hasHydrated);
    const isAuthenticated = useSessionStore((s) => s.token !== null);

    useEffect(() => {
        if (hasHydrated && !isAuthenticated) router.replace('/login');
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