import { Dialog } from '@/components/agenda/Dialog';
import { formatLongDate, formatTime } from '@/lib/agenda-dates';
import type { AppointmentWithRelations } from '@/types/appointment';
import { petName, withVet } from './appointment-display';
import { StatusBadge } from './StatusBadge';

/** «Ver detalle» de una cita que ya se completó o se canceló. */
export function AppointmentDetail({
  appointment,
  onClose,
}: {
  appointment: AppointmentWithRelations;
  onClose: () => void;
}) {
  const date = new Date(appointment.appointmentDate);

  return (
    <Dialog title={appointment.reason} onClose={onClose}>
      <div className="flex flex-col gap-2 text-sm leading-[22px]">
        <p>
          {formatLongDate(date)}, {formatTime(date)}
        </p>
        <p className="text-navy-500">
          {petName(appointment)} {withVet(appointment)}
        </p>
        <StatusBadge status={appointment.status} />
      </div>
      {appointment.diagnosis && <Note title="Diagnóstico" text={appointment.diagnosis} />}
      {appointment.instructions && <Note title="Instrucciones" text={appointment.instructions} />}
    </Dialog>
  );
}

function Note({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="whitespace-pre-line text-sm leading-[22px] text-navy-500">{text}</p>
    </div>
  );
}
