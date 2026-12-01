'use client';

import { useState } from 'react';
import { isSameDay } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { CalendarEvent } from './CalendarEvent';
import { EventPopover } from './EventPopover';

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const HOUR_HEIGHT = 48;
const FIRST_HOUR = 8;
const LAST_HOUR = 17;

const hourLabel = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? 'a. m.' : 'p. m.'}`;
const hourOf = (item: AppointmentWithRelations) => {
  const date = new Date(item.appointmentDate);
  return date.getHours() + date.getMinutes() / 60;
};

/** Reparte en carriles las citas que se pisan (cada una ocupa una hora). */
function intoLanes(events: AppointmentWithRelations[]) {
  const ends: number[] = [];
  const placed = events.map((appointment) => {
    const start = hourOf(appointment);
    let lane = ends.findIndex((end) => end <= start);
    if (lane === -1) lane = ends.length;
    ends[lane] = start + 1;
    return { appointment, start, lane };
  });

  return { placed, lanes: Math.max(1, ends.length) };
}

/** Semana por horas. Solo escritorio: en móvil se usa el mes. */
export function CalendarWeek({
  days,
  appointments,
  renderActions,
}: {
  days: Date[];
  appointments: AppointmentWithRelations[];
  renderActions?: (appointment: AppointmentWithRelations) => React.ReactNode;
}) {
  const [openId, setOpenId] = useState<number | null>(null);
  const today = new Date();
  const byDay = days.map((day) =>
    appointments.filter((item) => isSameDay(new Date(item.appointmentDate), day)),
  );

  // El horario se estira si hay citas fuera de 8 a. m. a 5 p. m.
  const hoursUsed = byDay.flat().map((item) => Math.floor(hourOf(item)));
  const first = Math.min(FIRST_HOUR, ...hoursUsed);
  const last = Math.max(LAST_HOUR, ...hoursUsed);
  const hours = Array.from({ length: last - first + 1 }, (_, index) => first + index);

  return (
    <div className="flex">
      <div className="w-16 shrink-0 pt-7">
        {hours.map((hour) => (
          <p key={hour} className="h-12 text-xs leading-[18px] text-navy-300">
            {hourLabel(hour)}
          </p>
        ))}
      </div>

      {days.map((day, column) => {
        const { placed, lanes } = intoLanes(byDay[column]);

        return (
          <div key={day.toISOString()} className="min-w-0 flex-1">
            <p
              className={`h-7 px-2 text-sm font-medium leading-5 ${
                isSameDay(day, today) ? 'text-navy-900' : 'text-navy-500'
              }`}
            >
              {WEEKDAYS[column]} {day.getDate()}
            </p>
            <div className="relative border-l border-navy-100">
              {hours.map((hour) => (
                <div key={hour} className="h-12 border-t border-navy-100" />
              ))}

              {placed.map(({ appointment, start, lane }) => (
                <div
                  key={appointment.id}
                  className="absolute h-11 px-[3px]"
                  style={{
                    top: (start - first) * HOUR_HEIGHT + 2,
                    left: `${(lane / lanes) * 100}%`,
                    width: `${100 / lanes}%`,
                  }}
                >
                  <CalendarEvent
                    appointment={appointment}
                    expanded={openId === appointment.id}
                    onClick={() => setOpenId((id) => (id === appointment.id ? null : appointment.id))}
                    className="h-full items-start"
                  />
                  {openId === appointment.id && (
                    <EventPopover
                      appointment={appointment}
                      onClose={() => setOpenId(null)}
                      className={`${column >= 4 ? 'right-0' : 'left-0'} ${
                        start - first >= 5
                          ? `bottom-full mb-1 ${column >= 4 ? 'origin-bottom-right' : 'origin-bottom-left'}`
                          : `top-full mt-1 ${column >= 4 ? 'origin-top-right' : 'origin-top-left'}`
                      }`}
                      actions={renderActions?.(appointment)}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
