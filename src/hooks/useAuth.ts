'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { ApiError } from '@/lib/api';
import { clearSession, getUser, isAuthenticated, setSession } from '@/lib/session';
import type { LoginInput, RegisterInput, User } from '@/types/auth';

/**
 * Estado de sesión del usuario.
 *
 * `loading` es la hidratación inicial: en el primer render del servidor no
 * hay localStorage, así que leemos la sesión dentro de useEffect.
 */
export function useAuth() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
    setUser(isAuthenticated() ? getUser() : null);
    setLoading(false);
    }, []);

  /** Inicia sesión y redirige al feed. Devuelve true si funcionó. */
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
        // 401 Unauthorized ("no autorizado") = credenciales incorrectas.
        setError(err instanceof ApiError ? err.message : 'No se pudo iniciar sesión.');
        return false;
        } finally {
        setSubmitting(false);
        }
    },
    [router],
    );

  /** Registra un usuario nuevo (rol owner) y lo deja logueado. */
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
        // 409 Conflict ("conflicto") = el correo ya está registrado.
        setError(err instanceof ApiError ? err.message : 'No se pudo crear la cuenta.');
        return false;
        } finally {
        setSubmitting(false);
        }
    },
    [router],
    );

  /** Cierra sesión: borra el token y manda al login. */
    const logout = useCallback(() => {
    clearSession();
    setUser(null);
    router.replace('/login');
    }, [router]);

    return { user, loading, submitting, error, login, register, logout };

}