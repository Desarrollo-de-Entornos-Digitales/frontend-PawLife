import { DetailRow } from '@/components/pets/DetailSection';
import { formatDayLong, toDay } from '@/lib/day';
import type { Appointment } from '@/types/appointment';
import { StatusBadge } from './StatusBadge';

/** Una cita en el detalle de la mascota: fecha, motivo, diagnóstico y estado. */
export function AppointmentItem({ appointment }: { appointment: Appointment }) {
  return (
    <DetailRow
      title={formatDayLong(toDay(new Date(appointment.appointmentDate)))}
      subtitle={
        <>
          {appointment.reason}
          {appointment.diagnosis && <span className="block">Diagnóstico: {appointment.diagnosis}</span>}
        </>
      }
      badge={<StatusBadge status={appointment.status} />}
    />
  );
}
