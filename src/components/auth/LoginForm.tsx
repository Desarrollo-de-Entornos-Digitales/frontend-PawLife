'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert, Button, InputPassword, InputText } from '@/components/ui';
import { AuthCard } from '@/components/auth/AuthCard';
import { useAuth } from '@/hooks/useAuth';

/** Formulario de inicio de sesión. */
export function LoginForm() {
    const { login, submitting, error } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [touched, setTouched] = useState(false);

  // Validación mínima en el cliente; la de verdad la hace el backend.
    const emailError = touched && !email.includes('@') ? 'Escribe un correo válido.' : undefined;
    const passwordError = touched && password.length < 6 ? 'Mínimo 6 caracteres.' : undefined;

    const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (!email.includes('@') || password.length < 6) return;
    await login({ email, password });
    };

    return (
    <AuthCard tone="navy" title="Inicia sesión" subtitle="Ingresa para cuidar a tus mascotas">
        <form onSubmit={onSubmit} className="space-y-4">
        {error && <Alert tone="error">{error}</Alert>}

        <InputText
            label="Correo electrónico"
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="tucorreo@ejemplo.com"
            error={emailError}
            required
        />
        <InputPassword
            label="Contraseña"
            name="password"
            value={password}
            onChange={setPassword}
            error={passwordError}
            required
        />

        <div className="pt-2">
            <Button type="submit" variant="cream" loading={submitting} fullWidth>
            Iniciar sesión
            </Button>
        </div>

        <p className="text-center text-sm text-navy-100">
            ¿No tienes cuenta?{' '}
            <Link href="/register" className="font-semibold text-gold-500 hover:text-gold-300">
            Regístrate
            </Link>
        </p>
        </form>
    </AuthCard>
    );
}
