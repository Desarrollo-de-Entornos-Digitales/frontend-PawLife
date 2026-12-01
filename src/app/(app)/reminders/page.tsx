'use client';

import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { buttons, surface } from '@/components/agenda/styles';
import { DeleteReminderModal } from '@/components/reminders/DeleteReminderModal';
import { ReminderForm } from '@/components/reminders/ReminderForm';
import { ReminderRow } from '@/components/reminders/ReminderRow';
import { sortReminders, TYPE_LABEL } from '@/components/reminders/reminder-display';
import { Pagination } from '@/components/ui';
import { useReminders } from '@/hooks/useReminders';
import { useToggleReminder } from '@/hooks/useToggleReminder';
import { hasPermission } from '@/lib/permissions';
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

/** Qué formulario está abierto, si hay alguno. */
type FormState = { reminder?: ReminderWithPet } | null;

/** En móvil las acciones van más juntas. */
const ACTION = 'max-md:!px-3';

/** Pantalla «Mis recordatorios». */
export default function RemindersPage() {
  const user = useSessionStore((s) => s.user);
  const [reloadToken, setReloadToken] = useState(0);
  const { reminders, loading, error, setCompletedLocally } = useReminders(user, reloadToken);
  const [form, setForm] = useState<FormState>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<ReminderWithPet | null>(null);
  const { pending, toggle } = useToggleReminder((reminder, completed) => {
    setCompletedLocally(reminder.id, completed);
    setNotice(
      `Marcaste «${reminder.title}» como ${completed ? 'completado' : 'pendiente'}.`,
    );
  });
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

  // Ocultar botones es experiencia de usuario; quien protege es el backend.
  const canCreate = hasPermission('CREATE_REMINDER');
  const canEdit = hasPermission('UPDATE_REMINDER');
  const canDelete = hasPermission('DELETE_REMINDER');

  const openForm = (next: NonNullable<FormState>) => {
    setNotice(null);
    setForm(next);
  };

  const reload = () => setReloadToken((value) => value + 1);

  const saved = (message: string) => {
    setForm(null);
    setNotice(message);
    setType('all');
    setPage(1);
    reload();
  };

  const deleted = (message: string) => {
    setDeleting(null);
    setNotice(message);
    reload();
  };

  const renderRow = (reminder: ReminderWithPet) => (
    <ReminderRow
      key={reminder.id}
      reminder={reminder}
      completed={pending[reminder.id] ?? reminder.completed}
      busy={reminder.id in pending}
      onToggle={canEdit ? () => toggle(reminder) : undefined}
      actions={
        (canEdit || canDelete) && (
          <>
            {canEdit && (
              <button type="button" className={`${buttons.text} ${ACTION}`} onClick={() => openForm({ reminder })}>
                Editar
              </button>
            )}
            {canDelete && (
              <button type="button" className={`${buttons.danger} ${ACTION}`} onClick={() => setDeleting(reminder)}>
                Eliminar
              </button>
            )}
          </>
        )
      }
    />
  );

  if (form && user) {
    return (
      <AgendaCanvas>
        <ReminderForm user={user} reminder={form.reminder} onClose={() => setForm(null)} onSaved={saved} />
      </AgendaCanvas>
    );
  }

  return (
    <AgendaCanvas>
      <AgendaSection
        title="Mis recordatorios"
        subtitle="Que no se te pase ninguna vacuna, dosis o control."
        notice={notice}
        action={
          canCreate && !error && (loading || reminders.length > 0) && (
            <button type="button" className={buttons.primaryOnPage} onClick={() => openForm({})}>
              Crear recordatorio
            </button>
          )
        }
      >
        {error ? (
          <StateMessage
            art="error"
            title="No pudimos cargar tus recordatorios"
            text="Revisa tu conexión e inténtalo de nuevo."
            actionLabel="Reintentar"
            onAction={reload}
          />
        ) : !loading && reminders.length === 0 ? (
          <StateMessage
            art="empty"
            title="Aún no tienes recordatorios"
            text="Crea uno para la próxima vacuna, dosis o control."
            actionLabel={canCreate ? 'Crear recordatorio' : undefined}
            onAction={() => openForm({})}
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
                    onCard
                  />
                </div>
              </div>
            )}
          </>
        )}
      </AgendaSection>

      {deleting && (
        <DeleteReminderModal reminder={deleting} onClose={() => setDeleting(null)} onDeleted={deleted} />
      )}
    </AgendaCanvas>
  );
}
