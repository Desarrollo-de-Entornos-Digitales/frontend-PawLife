import { formatShortClock, formatTime } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { EVENT_STYLE, petName, STATUS } from './appointment-display';

/** Evento del calendario: punto de color, hora y mascota. */
export function CalendarEvent({
  appointment,
  expanded,
  onClick,
  className = '',
}: {
  appointment: AppointmentWithRelations;
  expanded: boolean;
  onClick: () => void;
  className?: string;
}) {
  const date = new Date(appointment.appointmentDate);
  const style = EVENT_STYLE[appointment.status];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-label={`${petName(appointment)}, ${formatTime(date)}, ${STATUS[appointment.status].label}`}
      className={`flex w-full min-w-0 items-center gap-1.5 rounded-sm px-2 py-1 text-left text-xs leading-[18px] text-navy-900 transition-[scale] duration-120 ease-out-strong active:scale-[0.97] ${style.box} ${className}`}
    >
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${style.dot}`} />
      <span className="truncate">
        {formatShortClock(date)} {petName(appointment)}
      </span>
    </button>
  );
}
