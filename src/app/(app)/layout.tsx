'use client';

import { AuthGuard } from '@/components/auth/AuthGuard';
import { useAuth } from '@/hooks/useAuth';

/**
 * Layout de la zona privada: protege la ruta y pinta la Navbar.
 * El logout se pasa por props a la Navbar (ella no usa useAuth).
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { user, logout } = useAuth();

    return (
    <AuthGuard>
        {user && <Navbar user={user} onLogout={logout} />}
        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6">{children}</main>
    </AuthGuard>
    );
}
