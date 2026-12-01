'use client';

import { useEffect, useRef } from 'react';
import { surface } from '@/components/agenda/styles';
import { formatTime, formatWeekdayDate } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { petName, withVet } from './appointment-display';
import { StatusBadge } from './StatusBadge';

/**
 * Detalle de una cita. Crece desde el evento que se tocó, por eso quien lo usa
 * le pasa en `className` la posición y el origen de la animación.
 */
export function EventPopover({
  appointment,
  onClose,
  className,
  actions,
}: {
  appointment: AppointmentWithRelations;
  onClose: () => void;
  className: string;
  actions?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const date = new Date(appointment.appointmentDate);

  // Se cierra con Escape o al tocar fuera.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const onPointerDown = (event: PointerEvent) => {
      // El contenedor incluye el evento, para que tocarlo de nuevo no lo reabra.
      if (!ref.current?.parentElement?.contains(event.target as Node)) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Detalle de la cita: ${appointment.reason}`}
      className={`absolute z-20 flex w-[300px] flex-col gap-2 border border-navy-100 p-4 text-left !shadow-[0_10px_24px_rgb(33_57_67/0.18)] transition-[opacity,scale] duration-180 ease-out-strong starting:scale-95 starting:opacity-0 ${surface} ${className}`}
    >
      <p className="font-display text-xl font-medium leading-7">{appointment.reason}</p>
      <p className="text-sm leading-[22px]">
        {formatWeekdayDate(date)}, {formatTime(date)}
      </p>
      <p className="text-sm leading-[22px] text-navy-500">
        {petName(appointment)} {withVet(appointment)}
      </p>
      <StatusBadge status={appointment.status} />
      {actions && <div className="flex flex-wrap items-center gap-1">{actions}</div>}
    </div>
  );
}
