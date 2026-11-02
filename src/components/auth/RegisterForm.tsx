'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert, Button, InputPassword, InputText } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';

/** Formulario de registro. El backend fuerza el rol `owner`. */
export function RegisterForm() {
    const { register, submitting, error } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [touched, setTouched] = useState(false);

    const nameError = touched && name.trim().length < 3 ? 'Mínimo 3 caracteres.' : undefined;
    const emailError = touched && !email.includes('@') ? 'Escribe un correo válido.' : undefined;
    const passwordError = touched && password.length < 6 ? 'Mínimo 6 caracteres.' : undefined;

    const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (name.trim().length < 3 || !email.includes('@') || password.length < 6) return;
    await register({ name: name.trim(), email, password });
    };

    return (
    <form onSubmit={onSubmit} className="space-y-4">
        {error && <Alert tone="error">{error}</Alert>}

        <InputText label="Nombre" name="name" value={name} onChange={setName} error={nameError} required />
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
        Crear cuenta
        </Button>

        <p className="text-sm text-gray-600">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-medium text-gray-900 underline">
            Inicia sesión
        </Link>
        </p>
    </form>
    );
}
