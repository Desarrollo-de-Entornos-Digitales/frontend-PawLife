import type { AppointmentStatus } from '@/types/appointment';
import { EVENT_STYLE, STATUS } from './appointment-display';

export function CalendarLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs leading-[18px] text-navy-500">
      {(Object.keys(STATUS) as AppointmentStatus[]).map((status) => (
        <li key={status} className="flex items-center gap-2">
          <span aria-hidden="true" className={`size-2 rounded-full ${EVENT_STYLE[status].dot}`} />
          {STATUS[status].label}
        </li>
      ))}
    </ul>
  );
}
