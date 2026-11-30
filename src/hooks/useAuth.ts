'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { ApiError } from '@/lib/api';
import { useSessionStore } from '@/store/session.store';
import type { LoginInput, RegisterInput, RoleName } from '@/types/auth';

/** Aviso cuando la cuenta es de un rol distinto al que se eligió. */
const WRONG_ROLE: Record<RoleName, string> = {
    owner: 'Esta cuenta es de dueño de mascota. Elige «Dueño» para entrar.',
    veterinarian: 'Esta cuenta es de veterinario. Elige «Veterinario» para entrar.',
};

export function useAuth() {
    const router = useRouter();

    const user = useSessionStore((s) => s.user);
    const hasHydrated = useSessionStore((s) => s.hasHydrated);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(
        async (input: LoginInput, expectedRole?: RoleName): Promise<boolean> => {
            setSubmitting(true);
            setError(null);

            try {
                const auth = await authService.login(input);

                // El rol lo define la cuenta. Si no coincide con el elegido, no se
                // guarda la sesión. Otros roles (admin) entran con cualquiera.
                const role = auth.user.role.name.toLowerCase();
                if (expectedRole && (role === 'owner' || role === 'veterinarian') && role !== expectedRole) {
                    setError(WRONG_ROLE[role]);
                    return false;
                }

                useSessionStore.getState().setSession(auth.access_token, auth.user);
                router.replace('/feed');
                return true;
            } catch (err) {
                setError(
                    err instanceof ApiError ? err.message : 'No se pudo iniciar sesión.'
                );
                return false;
            } finally {
                setSubmitting(false);
            }
        },
        [router]
    );

    const register = useCallback(
        async (input: RegisterInput): Promise<boolean> => {
            setSubmitting(true);
            setError(null);

            try {
                const auth = await authService.register(input);
                useSessionStore.getState().setSession(auth.access_token, auth.user);
                router.replace('/feed');
                return true;
            } catch (err) {
                setError(
                    err instanceof ApiError ? err.message : 'No se pudo crear la cuenta.'
                );
                return false;
            } finally {
                setSubmitting(false);
            }
        },
        [router]
    );

    const clearError = useCallback(() => setError(null), []);

    const logout = useCallback(() => {
        useSessionStore.getState().clearSession();
        router.replace('/login');
    }, [router]);

    return { user, loading: !hasHydrated, submitting, error, clearError, login, register, logout };
}