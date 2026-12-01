import type { BadgeProps } from '@/components/types';
import type { MedicationStatus } from '@/types/medication';

export const MEDICATION_STATUS_LABEL: Record<MedicationStatus, string> = {
    active: 'Activo',
    completed: 'Completado',
    discontinued: 'Suspendido',
};

export const MEDICATION_STATUS_TONE: Record<MedicationStatus, NonNullable<BadgeProps['tone']>> = {
    active: 'success',
    completed: 'neutral',
    discontinued: 'danger',
};