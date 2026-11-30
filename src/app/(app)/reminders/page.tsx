'use client';

import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { surface } from '@/components/agenda/styles';
import { ReminderRow } from '@/components/reminders/ReminderRow';
import { sortReminders, TYPE_LABEL } from '@/components/reminders/reminder-display';
import { Pagination } from '@/components/ui';
import { useReminders } from '@/hooks/useReminders';
import { useSessionStore } from '@/store/session.store';
import type { ReminderType, ReminderWithPet } from '@/types/reminder';

type TypeFilter = ReminderType | 'all';

const FILTERS: readonly { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  ...(Object.keys(TYPE_LABEL) as ReminderType[]).map((value) => ({
    value,
    label: TYPE_LABEL[value],
  })),
];

const PAGE_SIZE = 4;

/** Pantalla «Mis recordatorios». */
export default function RemindersPage() {
  const user = useSessionStore((s) => s.user);
  const [reloadToken, setReloadToken] = useState(0);
  const { reminders, loading, error } = useReminders(user, reloadToken);
  const [type, setType] = useState<TypeFilter>('all');
  const [page, setPage] = useState(1);

  // El backend no pagina /reminders, así que se pagina aquí.
  const filtered = sortReminders(
    type === 'all' ? reminders : reminders.filter((item) => item.type === type),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const groups = [
    { title: 'Pendientes', items: visible.filter((item) => !item.completed) },
    { title: 'Completados', items: visible.filter((item) => item.completed) },
  ].filter((group) => group.items.length > 0);

  const renderRow = (reminder: ReminderWithPet) => (
    <ReminderRow key={reminder.id} reminder={reminder} />
  );

  return (
    <AgendaCanvas>
      <AgendaSection
        title="Mis recordatorios"
        subtitle="Que no se te pase ninguna vacuna, dosis o control."
      >
        {error ? (
          <StateMessage
            art="error"
            title="No pudimos cargar tus recordatorios"
            text="Revisa tu conexión e inténtalo de nuevo."
            actionLabel="Reintentar"
            onAction={() => setReloadToken((value) => value + 1)}
          />
        ) : !loading && reminders.length === 0 ? (
          <StateMessage
            art="empty"
            title="Aún no tienes recordatorios"
            text="Crea uno para la próxima vacuna, dosis o control."
          />
        ) : (
          <>
            <FilterChips
              label="Filtrar por tipo"
              options={FILTERS}
              value={type}
              onChange={(next) => {
                setType(next);
                setPage(1);
              }}
            />

            {loading ? (
              <ListSkeleton label="Cargando tus recordatorios" />
            ) : (
              <div className={`flex flex-col gap-3 p-3 md:p-6 ${surface}`}>
                {groups.length === 0 && (
                  <p className="py-6 text-center text-sm text-navy-500">
                    No hay recordatorios de este tipo.
                  </p>
                )}

                {groups.map((group, index) => (
                  <section key={group.title} className={`flex flex-col gap-3 ${index > 0 ? 'pt-3' : ''}`}>
                    <h2 className="font-display text-xl font-medium leading-7">{group.title}</h2>
                    <ul className="flex flex-col gap-3">{group.items.map(renderRow)}</ul>
                  </section>
                ))}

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
            )}
          </>
        )}
      </AgendaSection>
    </AgendaCanvas>
  );
}
