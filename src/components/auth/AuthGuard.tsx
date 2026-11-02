'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';

/**
 * Protege las rutas privadas: si no hay sesión válida, manda al login.
 * Mientras resuelve la sesión muestra placeholders, para no parpadear.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
    if (!loading && !user) router.replace('/login');
    }, [loading, user, router]);

    if (loading) {
    return (
        <div className="mx-auto max-w-5xl space-y-3 p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full" />
        </div>
    );
    }

    if (!user) return null;

    return <>{children}</>;
}
