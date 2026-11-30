'use client';

import { useEffect } from 'react';

import { AuthGuard } from '@/components/auth/AuthGuard';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/Toaster';
import { useAuth } from '@/hooks/useAuth';
import { useSessionStore } from '@/store/session.store';

/**
 * Layout de la zona privada: la navbar arriba y debajo la pantalla.
 *
 * El fondo lo decide cada pantalla, porque en el Figma no son iguales: el
 * feed va sobre navy con la decoración detrás, y el detalle sobre crema.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { user, logout } = useAuth();

    // Restaura la sesión una sola vez, ya en el navegador (por skipHydration: true).
    useEffect(() => {
        void useSessionStore.persist.rehydrate();
    }, []);

    return (
        <AuthGuard>
            <div className="flex min-h-screen flex-col bg-cream-100">
                {user && <Navbar user={user} onLogout={logout} />}
                <div className="flex flex-1 flex-col">{children}</div>
                <Toaster />
            </div>
        </AuthGuard>
    );
}