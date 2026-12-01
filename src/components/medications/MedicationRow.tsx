import { Badge, Button } from '@/components/ui';
import type { Medication } from '@/types/medication';
import { MEDICATION_STATUS_LABEL, MEDICATION_STATUS_TONE } from './medicationStatus';

/** Se arma con partes para evitar desfases de zona horaria. */
function formatDate(iso: string, withYear: boolean) {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day)
    .toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: withYear ? 'numeric' : undefined })
    .replace(/\./g, '');
}

function formatRange(start: string, end: string | null) {
    return end ? `${formatDate(start, false)} – ${formatDate(end, true)}` : `Desde ${formatDate(start, true)}`;
}

interface MedicationRowProps {
    medication: Medication;
    onSuspend?: (id: number) => void;
}

export function MedicationRow({ medication, onSuspend }: MedicationRowProps) {
    const { id, name, dose, schedule, startDate, endDate, status } = medication;

    return (
    <li className="flex items-center justify-between gap-4 rounded-lg border border-navy-100 bg-white px-4 py-3.5 shadow-card transition-colors duration-[120ms] ease-in-out hover:bg-navy-50">
        <div>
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