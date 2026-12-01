'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert, Button, InputPassword, InputText } from '@/components/ui';
import { AuthCard } from '@/components/auth/AuthCard';
import { RoleSelector } from '@/components/auth/RoleSelector';
import { useAuth } from '@/hooks/useAuth';
import type { RoleName } from '@/types/auth';

/** Formulario de inicio de sesión. */
export function LoginForm() {
    const { login, submitting, error, clearError } = useAuth();
    const [role, setRole] = useState<RoleName>('owner');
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
    await login({ email, password }, role);
    };

    return (
    <AuthCard
        title="Inicia sesión"
        subtitle={role === 'owner' ? 'Ingresa para cuidar a tus mascotas' : 'Ingresa para atender a tus pacientes'}
    >
        {/* noValidate: los errores los muestra la app en español, no el aviso nativo del navegador. */}
        <form onSubmit={onSubmit} noValidate className="space-y-4">
        {error && <Alert tone="error">{error}</Alert>}

        <RoleSelector
            value={role}
            onChange={(next) => {
                setRole(next);
                clearError();
            }}
            disabled={submitting}
        />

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
            <Button type="submit" loading={submitting} fullWidth>
            Iniciar sesión
            </Button>
        </div>

        {/* El registro público solo crea cuentas de dueño. */}
        <p className="text-center text-sm text-navy-500">
            {role === 'owner' ? (
            <>
                ¿No tienes cuenta?{' '}
                <Link href="/register" className="font-semibold text-gold-600 hover:text-gold-500">
                Regístrate
                </Link>
            </>
            ) : (
            'Las cuentas de veterinario las activa un administrador.'
            )}
        </p>
        </form>
    </AuthCard>
    );
}
