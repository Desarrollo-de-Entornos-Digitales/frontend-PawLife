'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Backdrop } from '@/components/layout/Backdrop';
import { DeletePetModal } from '@/components/pets/DeletePetModal';
import { EditPetForm, type EditPetSubmitPayload } from '@/components/pets/EditPetForm';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';
import { ApiError } from '@/lib/api';
import { hasPermission, isVeterinarian } from '@/lib/permissions';
import { petsService } from '@/services/pets.service';
import { useNotificationsStore } from '@/store/notifications.store';

const CONTAINER = 'relative z-10 mx-auto w-full max-w-5xl px-4 py-6 sm:px-6';
const GLASS =
  'rounded-xl border border-white/60 bg-cream-50/70 p-5 backdrop-blur-sm dark:border-navy-300 dark:bg-white/10 sm:p-8';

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
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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
      <div className={CONTAINER}>
        <Alert tone="error">El identificador de la mascota no es válido.</Alert>
      </div>
    );
  }

  if (loading || weightLoadedFor !== petId) {
    return (
      <div className="relative flex flex-1 flex-col overflow-hidden bg-cream-100 dark:bg-navy-900">
        <Backdrop />
        <div className={`${CONTAINER} space-y-4`}>
          <Skeleton className="h-5 w-40" />
          <div className={GLASS}>
            <div className="grid gap-6 rounded-xl border border-navy-100 bg-white p-6 md:grid-cols-[180px_1fr]">
              <Skeleton className="aspect-square w-full rounded-xl" />
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-2/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative flex flex-1 flex-col overflow-hidden bg-cream-100 dark:bg-navy-900">
        <Backdrop />
        <div className={`${CONTAINER} space-y-4`}>
          <Link href="/feed" className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100">
            ← Volver al feed
          </Link>
          <Alert tone="error">{error}</Alert>
        </div>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="relative flex flex-1 flex-col overflow-hidden bg-cream-100 dark:bg-navy-900">
        <Backdrop />
        <div className={`${CONTAINER} space-y-4`}>
          <Link href="/feed" className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100">
            ← Volver al feed
          </Link>
          <Alert tone="info">No encontramos esta mascota.</Alert>
        </div>
      </div>
    );
  }

  const canEditWeight = isVeterinarian() || hasPermission('CREATE_WEIGHT_RECORD');

  const handleSubmit = async (payload: EditPetSubmitPayload) => {
    setSaving(true);
    setSubmitError(null);
    try {
      await petsService.update(pet.id, payload.pet);
      if (canEditWeight && payload.weightKg !== undefined && payload.weightKg !== initialWeight) {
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

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await petsService.delete(pet.id);
      useNotificationsStore.getState().addNotification('success', `${pet.name} fue eliminada`);
      router.replace('/feed');
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'No se pudo eliminar la mascota.';
      setDeleteError(msg);
      useNotificationsStore.getState().addNotification('error', msg);
    } finally {
      setDeleting(false);
    }
  };

  const canDelete = hasPermission('DELETE_PET');

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-cream-100 dark:bg-navy-900">
      <Backdrop />

      <div className={`${CONTAINER} space-y-4`}>
        <Link
          href={`/pets/${pet.id}`}
          className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100 dark:hover:text-cream-100"
        >
          ← Volver al detalle de {pet.name}
        </Link>

        <div className={GLASS}>
          <EditPetForm
            key={`${pet.id}-${initialWeight ?? 'none'}`}
            pet={pet}
            initialWeight={initialWeight}
            canEditWeight={canEditWeight}
            saving={saving}
            error={submitError}
            onSubmit={handleSubmit}
            dangerAction={
              canDelete ? (
                <button
                  type="button"
                  onClick={() => {
                    setDeleteError(null);
                    setConfirmDelete(true);
                  }}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 dark:text-red-300 dark:hover:bg-navy-700"
                >
                  Eliminar mascota
                </button>
              ) : undefined
            }
          />
        </div>

        <DeletePetModal
          open={confirmDelete}
          petName={pet.name}
          deleting={deleting}
          error={deleteError}
          onClose={() => setConfirmDelete(false)}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  );
}
