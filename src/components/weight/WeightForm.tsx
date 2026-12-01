'use client';

import { useState } from 'react';
import { FormActions, FormAlert, FormScreen } from '@/components/agenda/AgendaScreen';
import { PickerField, TextField } from '@/components/agenda/fields';
import { ApiError } from '@/lib/api';
import { today } from '@/lib/day';
import { weightService } from '@/services/weight.service';
import { useNotificationsStore } from '@/store/notifications.store';
import { formatKg } from './weight-display';

// La columna del backend es numeric(5,2): hasta 999,99 kg.
const MAX_KG = 999.99;

/** '12,4' y '12.4' valen lo mismo. Devuelve NaN si no es un número. */
function parseKg(text: string): number {
  const clean = text.trim().replace(',', '.');
  return clean === '' ? NaN : Number(clean);
}

/**
 * Formulario para registrar el peso. Valida solo después del primer intento de
 * guardar; cada error sale junto a su campo.
 */
export function WeightForm({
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
  const [values, setValues] = useState({ weight: '', date: today() });
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const set = (field: keyof typeof values) => (value: string) =>
    setValues((previous) => ({ ...previous, [field]: value }));

  const kg = parseKg(values.weight);

  const errors = {
    weight: values.weight.trim() === ''
      ? 'El peso es obligatorio.'
      : Number.isNaN(kg)
        ? 'Escribe un número, por ejemplo 12,4.'
        : kg <= 0
          ? 'El peso debe ser mayor que cero.'
          : kg > MAX_KG
            ? 'El peso no puede superar 999,99 kg.'
            : null,
    date: !values.date
      ? 'Elige la fecha de la medición.'
      : values.date > today()
        ? 'La fecha no puede estar en el futuro.'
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
      await weightService.create({ petId, weightKg: kg, measurementDate: values.date });

      useNotificationsStore.getState().addNotification('success', 'Peso registrado');
      onSaved(`Registraste ${formatKg(kg)} para ${petName}.`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'No se pudo registrar el peso.';
      setFailure(message);
      useNotificationsStore.getState().addNotification('error', message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      backLabel={`Volver al peso de ${petName}`}
      onBack={onClose}
      title="Registrar peso"
      subtitle={`Anota cuánto pesa ${petName} hoy o en la fecha de la medición.`}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {failure ? (
          <FormAlert>{failure}</FormAlert>
        ) : (
          attempted && invalid && <FormAlert>Revisa los campos marcados.</FormAlert>
        )}

        <div className="grid gap-4 md:grid-cols-2 md:gap-x-6">
          <TextField
            label="Peso (kg)"
            name="weight"
            placeholder="Ej. 12,4"
            value={values.weight}
            onChange={set('weight')}
            error={shown('weight')}
          />
          <PickerField
            type="date"
            label="Fecha de la medición"
            name="date"
            value={values.date}
            onChange={set('date')}
            error={shown('date')}
          />
        </div>

        <FormActions submitLabel="Guardar peso" savingLabel="Guardando…" saving={saving} onDiscard={onClose} />
      </form>
    </FormScreen>
  );
}
