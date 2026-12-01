'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AgendaCanvas, AgendaTop } from '@/components/agenda/AgendaScreen';
import { glassPanel } from '@/components/agenda/styles';
import { BackLink } from '@/components/layout/BackLink';
import { DeletePetModal } from '@/components/pets/DeletePetModal';
import { EditPetForm, type EditPetSubmitPayload } from '@/components/pets/EditPetForm';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';
import { ApiError } from '@/lib/api';
import { hasPermission, isVeterinarian } from '@/lib/permissions';
import { petsService } from '@/services/pets.service';
import { useNotificationsStore } from '@/store/notifications.store';

// Panel de vidrio centrado con la tarjeta del formulario, como en el Figma.
const PANEL = `md:min-h-[630px] md:px-8 md:py-10 ${glassPanel}`;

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
      <AgendaCanvas>
        <Alert tone="error">El identificador de la mascota no es válido.</Alert>
      </AgendaCanvas>
    );
  }

  if (loading || weightLoadedFor !== petId) {
    return (
      <AgendaCanvas>
        <AgendaTop>
          <Skeleton className="h-5 w-40" />
        </AgendaTop>
        <div className={PANEL}>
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
      </AgendaCanvas>
    );
  }

  if (error || !pet) {
    return (
      <AgendaCanvas>
        <AgendaTop>
          <BackLink href="/feed">Volver a mis mascotas</BackLink>
        </AgendaTop>
        <Alert tone={error ? 'error' : 'info'}>{error ?? 'No encontramos esta mascota.'}</Alert>
      </AgendaCanvas>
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
    <AgendaCanvas>
        <AgendaTop>
          <BackLink href={`/pets/${pet.id}`}>Volver al detalle de {pet.name}</BackLink>
        </AgendaTop>

        <div className={PANEL}>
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
    </AgendaCanvas>
  );
}
