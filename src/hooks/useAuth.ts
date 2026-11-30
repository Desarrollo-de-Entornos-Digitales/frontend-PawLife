'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { ApiError } from '@/lib/api';
import { useSessionStore } from '@/store/session.store';
import type { LoginInput, RegisterInput } from '@/types/auth';

export function useAuth() {
    const router = useRouter();

    const user = useSessionStore((s) => s.user);
    const hasHydrated = useSessionStore((s) => s.hasHydrated);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(
        async (input: LoginInput): Promise<boolean> => {
            setSubmitting(true);
            setError(null);

            try {
                const auth = await authService.login(input);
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

    const logout = useCallback(() => {
        useSessionStore.getState().clearSession();
        router.replace('/login');
    }, [router]);

    return { user, loading: !hasHydrated, submitting, error, login, register, logout };
}