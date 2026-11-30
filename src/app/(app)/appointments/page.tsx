'use client';

import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { surface } from '@/components/agenda/styles';
import { AppointmentCalendar } from '@/components/appointments/AppointmentCalendar';
import { AppointmentRow } from '@/components/appointments/AppointmentRow';
import { sortForList } from '@/components/appointments/appointment-display';
import { Pagination } from '@/components/ui';
import { useAppointmentAgenda } from '@/hooks/useAppointments';
import { useSessionStore } from '@/store/session.store';
import type { AppointmentStatus } from '@/types/appointment';

type StatusFilter = AppointmentStatus | 'all';
type View = 'calendar' | 'list';

const VIEWS: readonly { value: View; label: string }[] = [
  { value: 'calendar', label: 'Calendario' },
  { value: 'list', label: 'Lista' },
];

const FILTERS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'scheduled', label: 'Programadas' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'completed', label: 'Completadas' },
  { value: 'cancelled', label: 'Canceladas' },
];

const PAGE_SIZE = 4;

/** Pantalla «Mis citas». */
export default function AppointmentsPage() {
  const user = useSessionStore((s) => s.user);
  const { appointments } = useAppointmentAgenda(user);
  const [view, setView] = useState<View>('calendar');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [page, setPage] = useState(1);

  // El backend no pagina /appointments, así que se pagina aquí.
  const filtered = sortForList(
    status === 'all' ? appointments : appointments.filter((item) => item.status === status),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <AgendaCanvas>
      <AgendaSection
        title="Mis citas"
        subtitle="Agenda, cambia o cancela las citas de tus mascotas."
      >
        <FilterChips label="Vista" options={VIEWS} value={view} onChange={setView} />

        {/* Fundido de 150 ms al cambiar de vista. */}
        <div
          key={view}
          className="flex flex-col gap-5 transition-opacity duration-150 ease-out-strong md:gap-6 starting:opacity-0"
        >
          {view === 'calendar' ? (
            <AppointmentCalendar appointments={appointments} />
          ) : (
            <>
              <FilterChips
                label="Filtrar por estado"
                options={FILTERS}
                value={status}
                onChange={(next) => {
                  setStatus(next);
                  setPage(1);
                }}
              />

              <div className={`flex flex-col gap-3 p-3 md:p-6 ${surface}`}>
                {visible.length === 0 ? (
                  <p className="py-6 text-center text-sm text-navy-500">No hay citas con este estado.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {visible.map((appointment) => (
                      <AppointmentRow key={appointment.id} appointment={appointment} />
                    ))}
                  </ul>
                )}
                <div className="pt-3 empty:hidden">
                  <Pagination
                    page={currentPage}
                    totalPages={totalPages}
                    total={filtered.length}
                    limit={PAGE_SIZE}
                    onPageChange={setPage}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </AgendaSection>
    </AgendaCanvas>
  );
}
