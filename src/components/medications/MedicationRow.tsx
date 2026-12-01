import { Badge, Button } from '@/components/ui';
import { formatDay, formatDayShort } from '@/lib/day';
import type { Medication } from '@/types/medication';
import { MEDICATION_STATUS_LABEL, MEDICATION_STATUS_TONE } from './medicationStatus';

/** «10 nov – 20 nov 2026», o «Desde 10 nov 2026» si el tratamiento sigue abierto. */
function formatRange(start: string, end: string | null) {
    return end ? `${formatDayShort(start)} – ${formatDay(end)}` : `Desde ${formatDay(start)}`;
}

interface MedicationRowProps {
    medication: Medication;
    onSuspend?: (id: number) => void;
}

export function MedicationRow({ medication, onSuspend }: MedicationRowProps) {
    const { id, name, dose, schedule, startDate, endDate, status } = medication;

    return (
    <li className="flex min-h-[70px] flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg bg-white px-4 py-3.5 text-navy-900 shadow-card transition-colors duration-120 hover:bg-navy-50">
        <div className="min-w-0">
        <p className="text-sm font-medium text-navy-900">{name}</p>
        <p className="text-xs text-navy-500">
            {dose} · {schedule} · {formatRange(startDate, endDate)}
        </p>
        </div>
        <div className="flex items-center gap-3">
        {onSuspend && status === 'active' && (
            <Button variant="outline" onClick={() => onSuspend(id)}>
            Suspender
            </Button>
        )}
        <Badge tone={MEDICATION_STATUS_TONE[status]}>{MEDICATION_STATUS_LABEL[status]}</Badge>
        </div>
    </li>
    );
} 
