'use client';

import { useState } from 'react';
import { FormActions, FormAlert, FormScreen } from '@/components/agenda/AgendaScreen';
import { PickerField, TextField } from '@/components/agenda/fields';
import { ApiError } from '@/lib/api';
import { today } from '@/lib/day';
import { vaccinesService } from '@/services/vaccines.service';
import { useNotificationsStore } from '@/store/notifications.store';

const NAME_MAX = 100;

/**
 * Formulario para registrar una vacuna (solo veterinarios).
 *
 * Valida solo después del primer intento de guardar, y cada error sale junto
 * a su campo. La regla del Figma: la próxima dosis debe ser posterior a la
 * aplicación.
 */
export function VaccineForm({
  petId,
  petName,
  onClose,
  onSaved,
}: {
  petId: number;
  petName: string;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [values, setValues] = useState({ name: '', applicationDate: today(), nextDoseDate: '' });
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const set = (field: keyof typeof values) => (value: string) =>
    setValues((previous) => ({ ...previous, [field]: value }));

  const name = values.name.trim();

  const errors = {
    name: !name
      ? 'El nombre de la vacuna es obligatorio.'
      : name.length > NAME_MAX
        ? `El nombre no puede superar ${NAME_MAX} caracteres.`
        : null,
    applicationDate: values.applicationDate ? null : 'Elige la fecha de aplicación.',
    nextDoseDate:
      values.nextDoseDate && values.applicationDate && values.nextDoseDate <= values.applicationDate
        ? 'La próxima dosis debe ser posterior a la fecha de aplicación.'
        : null,
  };
  const shown = (field: keyof typeof errors) => (attempted ? errors[field] : null);
  const invalid = Object.values(errors).some(Boolean);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setAttempted(true);
    setFailure(null);
    if (invalid) return;

    setSaving(true);

    try {
      await vaccinesService.create({
        name,
        petId,
        applicationDate: values.applicationDate,
        ...(values.nextDoseDate ? { nextDoseDate: values.nextDoseDate } : {}),
      });

      useNotificationsStore.getState().addNotification('success', 'Vacuna registrada');
      onSaved(`Registraste «${name}» en el historial de ${petName}.`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'No se pudo registrar la vacuna.';
      setFailure(message);
      useNotificationsStore.getState().addNotification('error', message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      backLabel={`Volver a las vacunas de ${petName}`}
      onBack={onClose}
      title="Registrar vacuna"
      subtitle={`Anota la vacuna aplicada a ${petName} y cuándo toca la siguiente.`}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {failure ? (
          <FormAlert>{failure}</FormAlert>
        ) : (
          attempted && invalid && <FormAlert>Revisa los campos marcados.</FormAlert>
        )}

        <TextField
          label="Nombre de la vacuna"
          name="name"
          placeholder="Ej. Rabia"
          maxLength={NAME_MAX}
          value={values.name}
          onChange={set('name')}
          error={shown('name')}
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-x-6">
          <PickerField
            type="date"
            label="Fecha de aplicación"
            name="applicationDate"
            value={values.applicationDate}
            onChange={set('applicationDate')}
            error={shown('applicationDate')}
          />
          <PickerField
            type="date"
            label="Próxima dosis (opcional)"
            name="nextDoseDate"
            value={values.nextDoseDate}
            onChange={set('nextDoseDate')}
            error={shown('nextDoseDate')}
          />
        </div>

        <FormActions submitLabel="Guardar vacuna" savingLabel="Guardando…" saving={saving} onDiscard={onClose} />
      </form>
    </FormScreen>
  );
}
