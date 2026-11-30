'use client';

import { useState } from 'react';
import { FormActions, FormAlert, FormScreen } from '@/components/agenda/AgendaScreen';
import { PickerField, SelectField, TextAreaField, TextField } from '@/components/agenda/fields';
import { usePetOptions, useVetOptions, type Option } from '@/hooks/useBookingOptions';
import { formatDayMonth, formatTime, fromInputs, toDateInput, toTimeInput } from '@/lib/agenda-dates';
import { ApiError } from '@/lib/api';
import { appointmentsService } from '@/services/appointments.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { AppointmentStatus, AppointmentWithRelations } from '@/types/appointment';
import type { User } from '@/types/auth';
import { petName, STATUS } from './appointment-display';

const REASON_MAX = 150;

const STATUS_OPTIONS = (Object.keys(STATUS) as AppointmentStatus[]).map((value) => ({
  value,
  label: STATUS[value].label,
}));

/** Añade la opción actual si el listado no la trae (p. ej. mientras carga). */
function withCurrent(options: Option[], id: number | undefined, label: string | undefined) {
  if (!id || !label || options.some((option) => option.value === String(id))) return options;
  return [...options, { value: String(id), label }];
}

/**
 * Formulario para agendar una cita o editarla (si llega `appointment`).
 * Valida solo después del primer intento de guardar.
 */
export function AppointmentForm({
  user,
  appointment,
  initialDay,
  onClose,
  onSaved,
}: {
  user: User;
  appointment?: AppointmentWithRelations;
  /** Día elegido en el calendario. */
  initialDay?: Date;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const current = appointment ? new Date(appointment.appointmentDate) : null;
  const pets = usePetOptions(user);
  const vets = useVetOptions();

  const [values, setValues] = useState({
    petId: appointment ? String(appointment.petId) : '',
    vetId: appointment ? String(appointment.vetId) : '',
    day: current ? toDateInput(current) : initialDay ? toDateInput(initialDay) : '',
    time: current ? toTimeInput(current) : '',
    reason: appointment?.reason ?? '',
    status: appointment?.status ?? 'scheduled',
    diagnosis: appointment?.diagnosis ?? '',
    instructions: appointment?.instructions ?? '',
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
    petId: values.petId ? null : 'Selecciona una mascota.',
    vetId: values.vetId ? null : 'Selecciona un veterinario.',
    day: values.day && (unchangedDate || values.day >= today) ? null : 'Elige una fecha válida.',
    time: !values.time
      ? 'Elige una hora.'
      : date && !unchangedDate && values.day === today && date < new Date()
        ? 'Elige una hora que no haya pasado.'
        : null,
    reason: values.reason.trim() ? null : 'El motivo de la cita es obligatorio.',
  };
  const shown = (field: keyof typeof errors) => (attempted ? errors[field] : null);
  const invalid = Object.values(errors).some(Boolean);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setAttempted(true);
    setFailure(null);
    if (invalid || !date) return;

    setSaving(true);
    const input = {
      petId: Number(values.petId),
      vetId: Number(values.vetId),
      appointmentDate: date.toISOString(),
      reason: values.reason.trim(),
    };

    try {
      if (appointment) {
        await appointmentsService.update(appointment.id, {
          ...input,
          status: values.status as AppointmentStatus,
          diagnosis: values.diagnosis.trim(),
          instructions: values.instructions.trim(),
        });
      } else {
        await appointmentsService.create(input);
      }

      const toast = appointment ? 'Cambios guardados' : 'Cita agendada';
      useNotificationsStore.getState().addNotification('success', toast);
      onSaved(`${toast} para el ${formatDayMonth(date)} a las ${formatTime(date)}`);
    } catch (err) {
      // 409 Conflict (ConflictException): el horario ya está ocupado.
      const message = err instanceof ApiError ? err.message : 'No se pudo guardar la cita.';
      setFailure(message);
      useNotificationsStore.getState().addNotification('error', message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      backLabel="Volver a mis citas"
      onBack={onClose}
      title={appointment ? 'Editar cita' : 'Agendar cita'}
      subtitle={
        appointment && current
          ? `Cita de ${petName(appointment)} del ${formatDayMonth(current)}.`
          : 'Elige la mascota, el veterinario y el horario.'
      }
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {failure ? (
          <FormAlert>{failure}</FormAlert>
        ) : (
          attempted &&
          invalid && (
            <FormAlert>
              Revisa los campos marcados
              <span className="hidden md:inline"> para agendar la cita</span>.
            </FormAlert>
          )
        )}

        <div className="grid gap-4 md:grid-cols-2 md:gap-x-6">
          <SelectField
            label="Mascota"
            name="petId"
            placeholder="Seleccionar mascota"
            options={withCurrent(pets.options, appointment?.petId, appointment?.pet?.name)}
            value={values.petId}
            onChange={set('petId')}
            error={shown('petId') ?? pets.error}
          />
          <SelectField
            label="Veterinario"
            name="vetId"
            placeholder="Seleccionar veterinario"
            options={withCurrent(vets.options, appointment?.vetId, appointment?.vet?.user?.name)}
            value={values.vetId}
            onChange={set('vetId')}
            error={shown('vetId') ?? vets.error}
          />
          <PickerField type="date" label="Fecha" name="day" value={values.day} onChange={set('day')} error={shown('day')} />
          <PickerField type="time" label="Hora" name="time" value={values.time} onChange={set('time')} error={shown('time')} />
        </div>

        <TextField
          label="Motivo (máximo 150 caracteres)"
          name="reason"
          placeholder="Ej. control de peso o vacunación"
          maxLength={REASON_MAX}
          value={values.reason}
          onChange={set('reason')}
          error={shown('reason')}
        />

        {appointment && (
          <>
            <SelectField label="Estado" name="status" options={STATUS_OPTIONS} value={values.status} onChange={set('status')} />
            <TextAreaField
              label="Diagnóstico (opcional)"
              name="diagnosis"
              placeholder="Se completa después de la consulta"
              value={values.diagnosis}
              onChange={set('diagnosis')}
            />
            <TextAreaField label="Instrucciones (opcional)" name="instructions" value={values.instructions} onChange={set('instructions')} />
          </>
        )}

        <FormActions
          submitLabel={appointment ? 'Guardar cambios' : 'Agendar cita'}
          savingLabel={appointment ? 'Guardando…' : 'Agendando…'}
          saving={saving}
          onDiscard={onClose}
        />
      </form>
    </FormScreen>
  );
}
