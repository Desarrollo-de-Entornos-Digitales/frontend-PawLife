import { rowBox } from '@/components/agenda/styles';
import { formatTime } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { petName, withVet } from './appointment-display';
import { StatusBadge } from './StatusBadge';

/** Cita del día elegido en el calendario móvil. */
export function DayAppointment({
  appointment,
  actions,
}: {
  appointment: AppointmentWithRelations;
  actions?: React.ReactNode;
}) {
  const date = new Date(appointment.appointmentDate);

  return (
    <li className={`flex flex-col gap-3 ${rowBox}`}>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium leading-5 text-navy-900">
          {formatTime(date)}, {appointment.reason.toLocaleLowerCase('es-CO')}
        </p>
        <p className="text-xs leading-[18px] text-navy-500">
          {petName(appointment)} {withVet(appointment)}
        </p>
      </div>
      <StatusBadge status={appointment.status} />
      {actions && <div className="flex flex-wrap items-center gap-1">{actions}</div>}
    </li>
  );
}
