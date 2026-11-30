import { rowBox } from '@/components/agenda/styles';
import { formatDayMonth, formatLongDate, formatTime } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { petName, withVet } from './appointment-display';
import { StatusBadge } from './StatusBadge';

/** Fila de la lista. En móvil los datos se apilan. */
export function AppointmentRow({
  appointment,
  actions,
}: {
  appointment: AppointmentWithRelations;
  actions?: React.ReactNode;
}) {
  const date = new Date(appointment.appointmentDate);
  const time = formatTime(date);

  return (
    <li className={`flex flex-col gap-3 md:flex-row md:items-center md:gap-4 ${rowBox}`}>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-sm font-medium leading-5 text-navy-900">
          <span className="md:hidden">{formatDayMonth(date)}</span>
          <span className="hidden md:inline">{formatLongDate(date)}</span>, {time}
        </p>
        <p className="text-xs leading-[18px] text-navy-500">
          {appointment.reason} de {petName(appointment)} {withVet(appointment)}
        </p>
      </div>
      <StatusBadge status={appointment.status} />
      {actions && (
        <div className="flex flex-wrap items-center gap-1 md:w-[260px] md:justify-end">{actions}</div>
      )}
    </li>
  );
}
