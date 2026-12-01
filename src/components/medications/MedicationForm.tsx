'use client';

import { useState } from 'react';
import { Alert, Button, InputSelect, InputText } from '@/components/ui';
import type { MedicationCatalogItem, MedicationStatus } from '@/types/medication';
import { MEDICATION_STATUS_LABEL } from './medicationStatus';

export interface MedicationFormValues {
    medicationCatalogId: string;
    dose: string;
    schedule: string;
    startDate: string;
    endDate: string;
    status: MedicationStatus;
}

type Errors = Partial<Record<keyof MedicationFormValues, string>>;

export function validateMedication(v: MedicationFormValues): Errors {
    const errors: Errors = {};
    if (!v.medicationCatalogId) errors.medicationCatalogId = 'Selecciona un medicamento del catálogo.';
        if (!v.dose.trim()) errors.dose = 'La dosis es obligatoria.';
            else if (v.dose.length > 50) errors.dose = 'La dosis no puede superar 50 caracteres.';
    if (!v.schedule.trim()) errors.schedule = 'El horario es obligatorio.';
            else if (v.schedule.length > 50) errors.schedule = 'El horario no puede superar 50 caracteres.';
  // La fecha de inicio es opcional. Las fechas AAAA-MM-DD se comparan bien como texto.
    if (v.endDate && v.startDate && v.endDate < v.startDate) {
    errors.endDate = 'La fecha de finalización debe ser igual o posterior al inicio.';
    }
    return errors;
}

const EMPTY: MedicationFormValues = {
    medicationCatalogId: '',
    dose: '',
    schedule: '',
    startDate: '',
    endDate: '',
    status: 'active',
};

interface MedicationFormProps {
    petName?: string;
    catalog: MedicationCatalogItem[];
    submitting: boolean;
    onSubmit: (values: MedicationFormValues) => void;
    onCancel: () => void;
}

export function MedicationForm({ petName, catalog, submitting, onSubmit, onCancel }: MedicationFormProps) {
    const [values, setValues] = useState<MedicationFormValues>(EMPTY);
    const [submitted, setSubmitted] = useState(false);

  // Los errores se calculan; solo se muestran después del primer intento.
    const errors = submitted ? validateMedication(values) : {};
    const hasErrors = Object.keys(errors).length > 0;

    function set<K extends keyof MedicationFormValues>(field: K, value: MedicationFormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    }

    function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateMedication(values)).length === 0) onSubmit(values);
    }

    return (
    <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto flex max-w-[640px] flex-col gap-6 rounded-xl bg-white p-8 text-navy-900 shadow-card dark:bg-navy-900 dark:text-white"
    >
        <div>
        <h1 className="font-display text-[32px] font-semibold leading-10">Agregar medicamento</h1>
        <p className="font-medium text-navy-500 dark:text-white">Registra el tratamiento de {petName ?? 'la mascota'}</p>
        </div>

        {hasErrors && <Alert tone="error">Revisa los campos marcados para guardar el medicamento.</Alert>}

        <div className="flex flex-col gap-4">
        <InputSelect
            label="Medicamento"
            name="medicationCatalogId"
            value={values.medicationCatalogId}
            onChange={(v) => set('medicationCatalogId', v)}
            options={catalog.map((c) => ({ value: String(c.id), label: c.name }))}
            placeholder="Selecciona un medicamento"
            error={errors.medicationCatalogId}
        />
        <div className="grid gap-4 sm:grid-cols-2">
            <InputText label="Dosis" name="dose" value={values.dose} onChange={(v) => set('dose', v)} error={errors.dose} />
            <InputText label="Horario" name="schedule" value={values.schedule} onChange={(v) => set('schedule', v)} error={errors.schedule} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
            <InputText label="Fecha de inicio (opcional)" name="startDate" type="date" value={values.startDate} onChange={(v) => set('startDate', v)} error={errors.startDate} />
            <InputText label="Fecha de fin (opcional)" name="endDate" type="date" value={values.endDate} onChange={(v) => set('endDate', v)} error={errors.endDate} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
            <InputSelect
            label="Estado"
            name="status"
            value={values.status}
            onChange={(v) => set('status', v as MedicationStatus)}
            options={Object.entries(MEDICATION_STATUS_LABEL).map(([value, label]) => ({ value, label }))}
            />
        </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onCancel}>
            Cancelar
        </Button>
        <Button type="submit" loading={submitting}>
            Guardar medicamento
        </Button>
        </div>
    </form>
    );
}