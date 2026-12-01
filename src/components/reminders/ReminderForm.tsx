'use client';

import { useState } from 'react';
import { FormActions, FormAlert, FormScreen } from '@/components/agenda/AgendaScreen';
import { PickerField, SelectField, TextAreaField, TextField } from '@/components/agenda/fields';
import { usePetOptions } from '@/hooks/useBookingOptions';
import { fromInputs, toDateInput, toTimeInput } from '@/lib/agenda-dates';
import { ApiError } from '@/lib/api';
import { remindersService } from '@/services/reminders.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { User } from '@/types/auth';
import type { ReminderType, ReminderWithPet } from '@/types/reminder';
import { TYPE_LABEL } from './reminder-display';

const TITLE_MAX = 120;

const TYPE_OPTIONS = (Object.keys(TYPE_LABEL) as ReminderType[]).map((value) => ({
  value,
  label: TYPE_LABEL[value],
}));

/**
 * Formulario para crear un recordatorio o editarlo (si llega `reminder`).
 * Valida solo después del primer intento de guardar.
 */
export function ReminderForm({
  user,
  reminder,
  onClose,
  onSaved,
}: {
  user: User;
  reminder?: ReminderWithPet;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const current = reminder ? new Date(reminder.remindAt) : null;
  const pets = usePetOptions(user);

  const [values, setValues] = useState({
    title: reminder?.title ?? '',
    petId: reminder ? String(reminder.petId) : '',
    type: reminder?.type ?? '',
    day: current ? toDateInput(current) : '',
    time: current ? toTimeInput(current) : '',
    description: reminder?.description ?? '',
  });
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const set = (field: keyof typeof values) => (value: string) =>
    setValues((previous) => ({ ...previous, [field]: value }));

  const date = fromInputs(values.day, values.time);
  const unchangedDate = current !== null && date !== null && date.getTime() === current.getTime();
  const today = toDateInput(new Date());

  const errors = {
    title: values.title.trim() ? null : 'El título es obligatorio.',
    petId: values.petId ? null : 'Selecciona una mascota.',
    day: values.day && (unchangedDate || values.day >= today) ? null : 'Elige una fecha válida.',
    time: !values.time
      ? 'Elige una hora.'
      : date && !unchangedDate && values.day === today && date < new Date()
        ? 'Elige una hora que no haya pasado.'
        : null,
  };
  const shown = (field: keyof typeof errors) => (attempted ? errors[field] : null);
  const invalid = Object.values(errors).some(Boolean);

  // Si la lista de mascotas aún no llega, se mantiene la que ya tenía.
  const petOptions =
    reminder?.pet && !pets.options.some((option) => option.value === String(reminder.petId))
      ? [...pets.options, { value: String(reminder.petId), label: reminder.pet.name }]
      : pets.options;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setAttempted(true);
    setFailure(null);
    if (invalid || !date) return;

    setSaving(true);
    const input = {
      title: values.title.trim(),
      petId: Number(values.petId),
      type: (values.type || undefined) as ReminderType | undefined,
      remindAt: date.toISOString(),
      description: values.description.trim(),
    };

    try {
      if (reminder) {
        await remindersService.update(reminder.id, input);
      } else {
        await remindersService.create({ ...input, createdByUserId: user.id });
      }

      useNotificationsStore
        .getState()
        .addNotification('success', reminder ? 'Cambios guardados' : 'Recordatorio creado');
      onSaved(reminder ? `Guardaste los cambios de «${input.title}».` : `Creaste «${input.title}».`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'No se pudo guardar el recordatorio.';
      setFailure(message);
      useNotificationsStore.getState().addNotification('error', message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      backLabel="Volver a mis recordatorios"
      onBack={onClose}
      title={reminder ? 'Editar recordatorio' : 'Crear recordatorio'}
      subtitle="Dinos qué recordar y cuándo."
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {failure ? (
          <FormAlert>{failure}</FormAlert>
        ) : (
          attempted && invalid && <FormAlert>Revisa los campos marcados.</FormAlert>
        )}

        <TextField
          label="Título (máximo 120 caracteres)"
          name="title"
          placeholder="Ej. refuerzo de vacuna"
          maxLength={TITLE_MAX}
          value={values.title}
          onChange={set('title')}
          error={shown('title')}
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-x-6">
          <SelectField
            label="Mascota"
            name="petId"
            placeholder="Seleccionar mascota"
            options={petOptions}
            value={values.petId}
            onChange={set('petId')}
            error={shown('petId') ?? pets.error}
          />
          <SelectField
            label="Tipo"
            name="type"
            placeholder="Seleccionar tipo"
            options={TYPE_OPTIONS}
            value={values.type}
            onChange={set('type')}
          />
          <PickerField type="date" label="Fecha" name="day" value={values.day} onChange={set('day')} error={shown('day')} />
          <PickerField type="time" label="Hora" name="time" value={values.time} onChange={set('time')} error={shown('time')} />
        </div>

        <TextAreaField
          label="Descripción (opcional)"
          name="description"
          placeholder="Detalles que quieras recordar"
          value={values.description}
          onChange={set('description')}
        />

        <FormActions
          submitLabel={reminder ? 'Guardar cambios' : 'Crear recordatorio'}
          savingLabel={reminder ? 'Guardando…' : 'Creando…'}
          saving={saving}
          onDiscard={onClose}
        />
      </form>
    </FormScreen>
  );
}
