'use client';

import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { buttons, surface } from '@/components/agenda/styles';
import { AppointmentCalendar } from '@/components/appointments/AppointmentCalendar';
import { AppointmentDetail } from '@/components/appointments/AppointmentDetail';
import { AppointmentForm } from '@/components/appointments/AppointmentForm';
import { AppointmentRow } from '@/components/appointments/AppointmentRow';
import { CancelAppointmentModal } from '@/components/appointments/CancelAppointmentModal';
import { isOpen, sortForList } from '@/components/appointments/appointment-display';
import { Pagination } from '@/components/ui';
import { useAppointmentAgenda } from '@/hooks/useAppointments';
import { hasPermission } from '@/lib/permissions';
import { useSessionStore } from '@/store/session.store';
import type { AppointmentStatus, AppointmentWithRelations } from '@/types/appointment';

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

/** Qué formulario está abierto, si hay alguno. */
type FormState = { appointment?: AppointmentWithRelations; day?: Date } | null;

/** Pantalla «Mis citas». */
export default function AppointmentsPage() {
  const user = useSessionStore((s) => s.user);
  const [reloadToken, setReloadToken] = useState(0);
  const { appointments, loading, error } = useAppointmentAgenda(user, reloadToken);
  const [form, setForm] = useState<FormState>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState<AppointmentWithRelations | null>(null);
  const [detail, setDetail] = useState<AppointmentWithRelations | null>(null);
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

  // Ocultar botones es experiencia de usuario; quien protege es el backend.
  const canBook = hasPermission('CREATE_APPOINTMENT');
  const canEdit = hasPermission('UPDATE_APPOINTMENT');

  const openForm = (next: NonNullable<FormState>) => {
    setNotice(null);
    setForm(next);
  };

  const retry = () => setReloadToken((value) => value + 1);

  const saved = (message: string) => {
    setForm(null);
    setNotice(message);
    // Se muestra la lista con la cita recién guardada.
    setView('list');
    setStatus('all');
    setPage(1);
    setReloadToken((value) => value + 1);
  };

  const cancelled = (message: string) => {
    setCancelling(null);
    setNotice(message);
    setReloadToken((value) => value + 1);
  };

  const renderActions = (appointment: AppointmentWithRelations) => {
    if (!isOpen(appointment)) {
      return (
        <button type="button" className={buttons.text} onClick={() => setDetail(appointment)}>
          Ver detalle
        </button>
      );
    }

    if (!canEdit) return null;

    return (
      <>
        <button type="button" className={buttons.text} onClick={() => openForm({ appointment })}>
          Editar
        </button>
        <button type="button" className={buttons.danger} onClick={() => setCancelling(appointment)}>
          Cancelar cita
        </button>
      </>
    );
  };

  if (form && user) {
    return (
      <AgendaCanvas>
        <AppointmentForm
          user={user}
          appointment={form.appointment}
          initialDay={form.day}
          onClose={() => setForm(null)}
          onSaved={saved}
        />
      </AgendaCanvas>
    );
  }

  return (
    <AgendaCanvas>
      <AgendaSection
        title="Mis citas"
        subtitle="Agenda, cambia o cancela las citas de tus mascotas."
        notice={notice}
        action={
          canBook && !error && (loading || appointments.length > 0) && (
            <button type="button" className={buttons.primaryOnPage} onClick={() => openForm({})}>
              Agendar cita
            </button>
          )
        }
      >
        {error ? (
          <StateMessage
            art="error"
            title="No pudimos cargar tus citas"
            text="Revisa tu conexión e inténtalo de nuevo."
            actionLabel="Reintentar"
            onAction={retry}
          />
        ) : !loading && appointments.length === 0 ? (
          <StateMessage
            art="empty"
            title="Aún no tienes citas"
            text="Agenda la primera y la verás aquí con su fecha y estado."
            actionLabel={canBook ? 'Agendar cita' : undefined}
            onAction={() => openForm({})}
          />
        ) : (
          <>
            <FilterChips label="Vista" options={VIEWS} value={view} onChange={setView} />

            {/* Fundido de 150 ms al cambiar de vista. */}
            <div
              key={view}
              className="flex flex-col gap-5 transition-opacity duration-150 ease-out-strong md:gap-6 starting:opacity-0"
            >
              {view === 'calendar' ? (
                loading ? (
                  <ListSkeleton label="Cargando tus citas" />
                ) : (
                  <AppointmentCalendar
                    appointments={appointments}
                    renderActions={renderActions}
                    onBook={canBook ? (day) => openForm({ day }) : undefined}
                  />
                )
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

                  {loading ? (
                    <ListSkeleton label="Cargando tus citas" />
                  ) : (
                    <div className={`flex flex-col gap-3 p-3 md:p-6 ${surface}`}>
                      {visible.length === 0 ? (
                        <p className="py-6 text-center text-sm text-navy-500">No hay citas con este estado.</p>
                      ) : (
                        <ul className="flex flex-col gap-3">
                          {visible.map((appointment) => (
                            <AppointmentRow
                              key={appointment.id}
                              appointment={appointment}
                              actions={renderActions(appointment)}
                            />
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
                          onCard
                        />
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </AgendaSection>

      {cancelling && (
        <CancelAppointmentModal
          appointment={cancelling}
          onClose={() => setCancelling(null)}
          onCancelled={cancelled}
        />
      )}
      {detail && <AppointmentDetail appointment={detail} onClose={() => setDetail(null)} />}
    </AgendaCanvas>
  );
}
