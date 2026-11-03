import { Badge } from '@/components/ui';
import { formatDateTime } from '@/lib/formatters';
import type { Appointment, AppointmentStatus } from '@/types/appointment';

/** Traducción y color de cada estado de la cita. */
const STATUS: Record<AppointmentStatus, { label: string; tone: 'neutral' | 'success' | 'warning' | 'danger' }> = {
  scheduled: { label: 'Agendada', tone: 'neutral' },
  confirmed: { label: 'Confirmada', tone: 'warning' },
  completed: { label: 'Completada', tone: 'success' },
  cancelled: { label: 'Cancelada', tone: 'danger' },
};

/** Una cita de la lista. */
export function AppointmentItem({ appointment }: { appointment: Appointment }) {
  const status = STATUS[appointment.status];

  return (
    <li className="border-b border-navy-50 py-2 last:border-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-navy-900">{appointment.reason}</p>
          <p className="text-xs text-navy-500">{formatDateTime(appointment.appointmentDate)}</p>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      {appointment.diagnosis && (
        <p className="mt-1 text-xs text-navy-700">
          <span className="font-medium">Diagnóstico:</span> {appointment.diagnosis}
        </p>
      )}
    </li>
  );
}
