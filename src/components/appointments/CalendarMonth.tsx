'use client';

import { useState } from 'react';
import { formatWeekdayDate, isSameDay, monthWeeks } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { EVENT_STYLE } from './appointment-display';
import { CalendarEvent } from './CalendarEvent';
import { EventPopover } from './EventPopover';

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const MAX_EVENTS = 2;

/**
 * Mes completo. En escritorio cada día muestra sus eventos; en móvil solo un
 * punto de color y al tocar el día se listan debajo.
 */
export function CalendarMonth({
  month,
  appointments,
  selectedDay,
  onSelectDay,
  onShowDay,
  renderActions,
}: {
  month: Date;
  appointments: AppointmentWithRelations[];
  /** Día elegido en móvil. */
  selectedDay: Date;
  onSelectDay: (day: Date) => void;
  /** «+N más»: abrir la semana de ese día. */
  onShowDay: (day: Date) => void;
  renderActions?: (appointment: AppointmentWithRelations) => React.ReactNode;
}) {
  const [openId, setOpenId] = useState<number | null>(null);
  const weeks = monthWeeks(month);
  const today = new Date();
  const eventsOf = (day: Date) =>
    appointments.filter((item) => isSameDay(new Date(item.appointmentDate), day));

  return (
    <>
      {/* Escritorio */}
      <div className="hidden md:block">
        <div className="grid grid-cols-7 text-sm font-medium leading-5 text-navy-500">
          {WEEKDAYS.map((name) => (
            <p key={name} className="px-2 pb-2">
              {name}
            </p>
          ))}
        </div>
        {weeks.map((week, weekIndex) => (
          <div key={week[0].toISOString()} className="grid grid-cols-7">
            {week.map((day, column) => {
              const events = eventsOf(day);
              const outside = day.getMonth() !== month.getMonth();
              const holdsOpen = events.some((item) => item.id === openId);

              return (
                <div
                  key={day.toISOString()}
                  className={`flex h-[104px] min-w-0 flex-col gap-1 border-t border-navy-100 p-2 ${
                    column < 6 ? 'border-r' : ''
                  } ${weekIndex === weeks.length - 1 ? 'border-b' : ''} ${holdsOpen ? 'bg-cream-100' : ''}`}
                >
                  <p
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm ${
                      isSameDay(day, today)
                        ? 'bg-navy-900 text-cream-100'
                        : outside
                          ? 'text-navy-300'
                          : 'text-navy-900'
                    }`}
                  >
                    {day.getDate()}
                  </p>

                  {events.slice(0, MAX_EVENTS).map((appointment) => (
                    <div key={appointment.id} className="relative">
                      <CalendarEvent
                        appointment={appointment}
                        expanded={openId === appointment.id}
                        onClick={() =>
                          setOpenId((id) => (id === appointment.id ? null : appointment.id))
                        }
                      />
                      {openId === appointment.id && (
                        <EventPopover
                          appointment={appointment}
                          onClose={() => setOpenId(null)}
                          // Se abre hacia donde haya espacio.
                          className={`${column >= 5 ? 'right-0' : 'left-0'} ${
                            weekIndex >= weeks.length - 2 && weekIndex > 1
                              ? `bottom-full mb-1 ${column >= 5 ? 'origin-bottom-right' : 'origin-bottom-left'}`
                              : `top-full mt-1 ${column >= 5 ? 'origin-top-right' : 'origin-top-left'}`
                          }`}
                          actions={renderActions?.(appointment)}
                        />
                      )}
                    </div>
                  ))}

                  {events.length > MAX_EVENTS && (
                    <button
                      type="button"
                      onClick={() => onShowDay(day)}
                      className="self-start px-2 text-xs text-navy-500 underline-offset-2 hover:underline"
                    >
                      +{events.length - MAX_EVENTS} más
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Móvil */}
      <div className="flex flex-col gap-1 md:hidden">
        <div aria-hidden="true" className="grid grid-cols-7 pb-3 text-center text-xs text-navy-500">
          {WEEKDAYS.map((name) => (
            <span key={name}>{name[0]}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {weeks.flat().map((day) => {
            const first = eventsOf(day)[0];
            const selected = isSameDay(day, selectedDay);
            const outside = day.getMonth() !== month.getMonth();

            return (
              <button
                key={day.toISOString()}
                type="button"
                onClick={() => onSelectDay(day)}
                aria-pressed={selected}
                aria-label={`${formatWeekdayDate(day)}${first ? ', con citas' : ''}`}
                className="flex h-12 flex-col items-center gap-0.5"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-sm ${
                    selected
                      ? 'bg-navy-900 text-cream-100'
                      : outside
                        ? 'text-navy-300'
                        : 'text-navy-900'
                  }`}
                >
                  {day.getDate()}
                </span>
                {first && <span className={`size-2 rounded-full ${EVENT_STYLE[first.status].dot}`} />}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
