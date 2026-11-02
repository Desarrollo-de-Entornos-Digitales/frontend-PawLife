
'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { ApiError } from '@/lib/api';
import {
    clearSession,
    getUser,
    isAuthenticated,
    setSession,
} from '@/lib/session';
import type { LoginInput, RegisterInput, User } from '@/types/auth';

export function useAuth() {
    const router = useRouter();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
    let active = true;

    const initializeSession = () => {
        const currentUser = isAuthenticated() ? getUser() : null;

        if (active) {
        setUser(currentUser);
        setLoading(false);
        }
    };

    initializeSession();

    return () => {
        active = false;
    };
    }, []);

    const login = useCallback(
    async (input: LoginInput): Promise<boolean> => {
        setSubmitting(true);
        setError(null);

        try {
        const auth = await authService.login(input);
        setSession(auth);
        setUser(auth.user);
        router.replace('/feed');
        return true;
        } catch (err) {
        setError(
            err instanceof ApiError
            ? err.message
            : 'No se pudo iniciar sesión.'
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
        setSession(auth);
        setUser(auth.user);
        router.replace('/feed');
        return true;
        } catch (err) {
        setError(
            err instanceof ApiError
            ? err.message
            : 'No se pudo crear la cuenta.'
        );
        return false;
        } finally {
        setSubmitting(false);
        }
    },
    [router]
    );

    const logout = useCallback(() => {
    clearSession();
    setUser(null);
    router.replace('/login');
    }, [router]);

    return {
    user,
    loading,
    submitting,
    error,
    login,
    register,
    logout,
    };
}
