'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert, Button, InputPassword, InputText } from '@/components/ui';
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
    <form onSubmit={onSubmit} className="space-y-4">
        {error && <Alert tone="error">{error}</Alert>}

        <InputText
        label="Correo"
        name="email"
        value={email}
        onChange={setEmail}
        placeholder="tu@correo.com"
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

        <Button type="submit" loading={submitting}>
        Iniciar sesión
        </Button>

        <p className="text-sm text-gray-600">
        ¿No tienes cuenta?{' '}
        <Link href="/register" className="font-medium text-gray-900 underline">
            Crear una
        </Link>
        </p>
    </form>
    );
}
