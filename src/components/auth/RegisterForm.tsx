'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert, Button, InputPassword, InputText } from '@/components/ui';
import { AuthCard } from '@/components/auth/AuthCard';
import { useAuth } from '@/hooks/useAuth';

/** Formulario de registro. El backend fuerza el rol `owner`. */
export function RegisterForm() {
    const { register, submitting, error } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [touched, setTouched] = useState(false);

    const nameError = touched && name.trim().length < 3 ? 'Mínimo 3 caracteres.' : undefined;
    const emailError = touched && !email.includes('@') ? 'Escribe un correo válido.' : undefined;
    // El teléfono es opcional; solo se valida el largo que acepta el backend.
    const phoneError =
    touched && phone.trim().length > 20 ? 'Máximo 20 caracteres.' : undefined;
    const passwordError = touched && password.length < 6 ? 'Mínimo 6 caracteres.' : undefined;
    const confirmError =
    touched && confirm !== password ? 'Las contraseñas no coinciden.' : undefined;

    const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);

    const trimmedPhone = phone.trim();
    if (
        name.trim().length < 3 ||
        !email.includes('@') ||
        trimmedPhone.length > 20 ||
        password.length < 6 ||
        confirm !== password
    ) {
        return;
    }

    // El teléfono solo viaja si se escribió: el DTO lo marca como opcional.
    await register({
        name: name.trim(),
        email,
        password,
        ...(trimmedPhone ? { phone: trimmedPhone } : {}),
    });
    };

    return (
    <AuthCard
        title="Crea tu cuenta"
        subtitle="Empieza a llevar el historial de tu mascota"
    >
        {/* noValidate: los errores los muestra la app en español, no el aviso nativo del navegador. */}
        <form onSubmit={onSubmit} noValidate className="space-y-4">
        {error && <Alert tone="error">{error}</Alert>}

        <InputText
            label="Nombre completo"
            name="name"
            value={name}
            onChange={setName}
            placeholder="Nombre y apellido"
            error={nameError}
            required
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
        <InputText
            label="Teléfono (Opcional)"
            name="phone"
            type="tel"
            value={phone}
            onChange={setPhone}
            placeholder="300 000 0000"
            error={phoneError}
        />
        <InputPassword
            label="Contraseña"
            name="password"
            value={password}
            onChange={setPassword}
            hint="Mínimo 6 caracteres"
            error={passwordError}
            required
        />
        <InputPassword
            label="Confirmar contraseña"
            name="confirm"
            value={confirm}
            onChange={setConfirm}
            error={confirmError}
            required
        />

        <div className="pt-2">
            <Button type="submit" loading={submitting} fullWidth>
            Crear cuenta
            </Button>
        </div>

        <p className="text-center text-sm text-navy-500">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold text-gold-600 hover:text-gold-500">
            Inicia sesión
            </Link>
        </p>
        </form>
    </AuthCard>
    );
}
