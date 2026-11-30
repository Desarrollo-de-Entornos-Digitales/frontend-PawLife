'use client';

import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { surface } from '@/components/agenda/styles';
import { AppointmentRow } from '@/components/appointments/AppointmentRow';
import { useAppointmentAgenda } from '@/hooks/useAppointments';
import { useSessionStore } from '@/store/session.store';

/** Pantalla «Mis citas». */
export default function AppointmentsPage() {
  const user = useSessionStore((s) => s.user);
  const { appointments } = useAppointmentAgenda(user);

  return (
    <AgendaCanvas>
      <AgendaSection
        title="Mis citas"
        subtitle="Agenda, cambia o cancela las citas de tus mascotas."
      >
        <div className={`p-3 md:p-6 ${surface}`}>
          <ul className="flex flex-col gap-3">
            {appointments.map((appointment) => (
              <AppointmentRow key={appointment.id} appointment={appointment} />
            ))}
          </ul>
        </div>
      </AgendaSection>
    </AgendaCanvas>
  );
}
