'use client';

import { useState } from 'react';
import { Icon } from '@/components/agenda/icons';
import { buttons, pageText, surface } from '@/components/agenda/styles';
import { addMonths, formatMonthTitle, formatWeekdayDate, isSameDay } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { CalendarLegend } from './CalendarLegend';
import { CalendarMonth } from './CalendarMonth';
import { DayAppointment } from './DayAppointment';

const ARROW =
  'flex size-11 shrink-0 items-center justify-center rounded-md border-[1.5px] border-navy-100 text-navy-900 transition-[scale,background-color] duration-160 ease-out-strong hover:bg-navy-50 active:scale-[0.97] md:size-10';

/** Tarjeta del calendario y, en móvil, las citas del día elegido. */
export function AppointmentCalendar({
  appointments,
  renderActions,
}: {
  appointments: AppointmentWithRelations[];
  renderActions?: (appointment: AppointmentWithRelations) => React.ReactNode;
}) {
  const [cursor, setCursor] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState(() => new Date());

  const move = (amount: number) => {
    const next = addMonths(cursor, amount);
    setCursor(next);
    setSelectedDay(next);
  };

  const goToday = () => {
    setCursor(new Date());
    setSelectedDay(new Date());
  };

  const dayAppointments = appointments.filter((item) =>
    isSameDay(new Date(item.appointmentDate), selectedDay),
  );

  return (
    <>
      <div className={`flex flex-col gap-4 px-3 pb-4 pt-3 md:p-6 ${surface}`}>
        <div className="flex items-center gap-2 md:gap-3">
          <button type="button" aria-label="Anterior" onClick={() => move(-1)} className={ARROW}>
            <Icon name="chevronLeft" />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={() => move(1)}
            className={`order-3 md:order-none ${ARROW}`}
          >
            <Icon name="chevronRight" />
          </button>
          <h2 className="order-2 flex-1 text-center font-display text-xl font-medium leading-7 md:order-none md:text-left">
            {formatMonthTitle(cursor)}
          </h2>
          <div className="hidden md:block">
            <button type="button" onClick={goToday} className={buttons.outline}>
              Hoy
            </button>
          </div>
        </div>

        {/* Al cambiar de mes solo aparece la cuadrícula. */}
        <div
          key={`${cursor.getFullYear()}-${cursor.getMonth()}`}
          className="transition-opacity duration-120 starting:opacity-0"
        >
          <CalendarMonth
            month={cursor}
            appointments={appointments}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            onShowDay={setSelectedDay}
            renderActions={renderActions}
          />
        </div>

        <CalendarLegend />
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        <h2 className={`font-display text-xl font-medium leading-7 ${pageText.title}`}>
          {formatWeekdayDate(selectedDay)}
        </h2>
        {dayAppointments.length === 0 ? (
          <p className={`text-sm ${pageText.secondary}`}>No hay citas este día.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {dayAppointments.map((appointment) => (
              <DayAppointment
                key={appointment.id}
                appointment={appointment}
                actions={renderActions?.(appointment)}
              />
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
