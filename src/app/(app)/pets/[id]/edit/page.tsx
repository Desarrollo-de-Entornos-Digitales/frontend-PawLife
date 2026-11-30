'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { EditPetForm, type EditPetSubmitPayload } from '@/components/pets/EditPetForm';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';
import { ApiError } from '@/lib/api';
import { petsService } from '@/services/pets.service';
import { useNotificationsStore } from '@/store/notifications.store';

const SHELL = 'mx-auto w-full max-w-4xl px-4 py-6 sm:px-6';

export default function EditPetPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const { pet, loading, error } = usePet(petId);
  const [initialWeight, setInitialWeight] = useState<number | null>(null);
  const [weightLoadedFor, setWeightLoadedFor] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (petId === null) return;
    let cancelled = false;
    petsService.getLatestWeight(petId).then((weight) => {
      if (!cancelled) {
        setInitialWeight(weight);
        setWeightLoadedFor(petId);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [petId]);

  if (petId === null) {
    return (
      <div className={SHELL}>
        <Alert tone="error">El identificador de la mascota no es válido.</Alert>
      </div>
    );
  }

  if (loading || weightLoadedFor !== petId) {
    return (
      <div className={`${SHELL} space-y-4`}>
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-8 w-56" />
        <div className="grid gap-6 rounded-xl border border-navy-100 bg-white p-6 md:grid-cols-[240px_1fr]">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${SHELL} space-y-4`}>
        <Link href="/feed" className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100">
          ← Volver al feed
        </Link>
        <Alert tone="error">{error}</Alert>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className={`${SHELL} space-y-4`}>
        <Link href="/feed" className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100">
          ← Volver al feed
        </Link>
        <Alert tone="info">No encontramos esta mascota.</Alert>
      </div>
    );
  }

  const handleSubmit = async (payload: EditPetSubmitPayload) => {
    setSaving(true);
    setSubmitError(null);
    try {
      await petsService.update(pet.id, payload.pet);
      if (payload.weightKg !== undefined && payload.weightKg !== initialWeight) {
        await petsService.recordWeight(pet.id, payload.weightKg);
      }
      useNotificationsStore.getState().addNotification('success', 'Mascota actualizada');
      router.push(`/pets/${pet.id}`);
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'No se pudieron guardar los cambios.';
      setSubmitError(msg);
      useNotificationsStore.getState().addNotification('error', msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 bg-cream-100 dark:bg-navy-900">
      <div className={`${SHELL} space-y-5`}>
        <Link
          href={`/pets/${pet.id}`}
          className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100 dark:hover:text-cream-100"
        >
          ← Volver a {pet.name}
        </Link>

        <header>
          <h1 className="font-display text-[32px] font-semibold leading-tight text-navy-900 dark:text-cream-100">
            Editar a {pet.name}
          </h1>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-100">
            Actualiza los datos generales y el peso actual de tu mascota.
          </p>
        </header>

        <EditPetForm
          key={`${pet.id}-${initialWeight ?? 'none'}`}
          pet={pet}
          initialWeight={initialWeight}
          saving={saving}
          error={submitError}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
