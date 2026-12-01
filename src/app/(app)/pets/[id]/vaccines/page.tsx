'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { buttons, pageText } from '@/components/agenda/styles';
import { BackLink } from '@/components/layout/BackLink';
import { Pagination } from '@/components/ui';
import { VaccineForm } from '@/components/vaccines/VaccineForm';
import { VaccineRow } from '@/components/vaccines/VaccineRow';
import { VaccineSummary } from '@/components/vaccines/VaccineSummary';
import { sortVaccines, summarize, vaccineStatus, type VaccineStatus } from '@/components/vaccines/vaccine-display';
import { usePet } from '@/hooks/usePet';
import { useVaccines } from '@/hooks/useVaccines';
import { useSessionStore } from '@/store/session.store';

type StatusFilter = VaccineStatus | 'all';

const FILTERS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'applied', label: 'Aplicadas' },
  { value: 'upcoming', label: 'Próximas' },
  { value: 'overdue', label: 'Vencidas' },
  { value: 'pending', label: 'Pendientes' },
];

// El backend no pagina /vaccines, así que se pagina aquí.
const PAGE_SIZE = 6;

/** Vacunas de una mascota. El veterinario registra; el dueño solo consulta. */
export default function PetVaccinesPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const user = useSessionStore((s) => s.user);
  // Ocultar el botón es experiencia de usuario; quien protege es el backend (403).
  const canCreate = user?.role.name === 'veterinarian';

  const [reloadToken, setReloadToken] = useState(0);
  const { pet } = usePet(petId);
  const { vaccines, loading, error } = useVaccines(petId, reloadToken);

  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [page, setPage] = useState(1);

  const petName = pet?.name ?? 'tu mascota';
  const reload = () => setReloadToken((value) => value + 1);

  if (petId === null) {
    return (
      <AgendaCanvas>
        <StateMessage
          art="error"
          title="Esta mascota no existe"
          text="El enlace no es válido. Vuelve a tus mascotas y elige una."
          actionLabel="Ir a mis mascotas"
          onAction={() => router.push('/feed')}
        />
      </AgendaCanvas>
    );
  }

  if (creating) {
    return (
      <AgendaCanvas>
        <VaccineForm
          petId={petId}
          petName={petName}
          onClose={() => setCreating(false)}
          onSaved={(message) => {
            setCreating(false);
            setNotice(message);
            setFilter('all');
            setPage(1);
            reload();
          }}
        />
      </AgendaCanvas>
    );
  }

  const summary = summarize(vaccines);
  const sorted = sortVaccines(vaccines);
  const filtered = filter === 'all' ? sorted : sorted.filter((vaccine) => vaccineStatus(vaccine) === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const registerButton = canCreate && !error && (
    <button type="button" className={buttons.gold} onClick={() => { setNotice(null); setCreating(true); }}>
      + Registrar vacuna
    </button>
  );

  return (
    <AgendaCanvas>
      <AgendaSection
        back={<BackLink href={`/pets/${petId}`}>Volver al detalle de {petName}</BackLink>}
        title={`Vacunas de ${petName}`}
        subtitle={
          loading
            ? 'Cargando…'
            : `${vaccines.length} ${vaccines.length === 1 ? 'vacuna registrada' : 'vacunas registradas'}`
        }
        notice={notice}
        action={registerButton}
      >
        {error ? (
          <StateMessage
            art="error"
            title="No pudimos cargar las vacunas"
            text="Revisa tu conexión e inténtalo de nuevo."
            actionLabel="Reintentar"
            onAction={reload}
          />
        ) : !loading && vaccines.length === 0 ? (
          <StateMessage
            art="empty"
            title={`${petName} aún no tiene vacunas`}
            text={
              canCreate
                ? 'Registra la primera para empezar su historial.'
                : 'Cuando el veterinario registre una, aparecerá aquí.'
            }
            actionLabel={canCreate ? 'Registrar vacuna' : undefined}
            onAction={() => setCreating(true)}
          />
        ) : (
          <>
            {!loading && (
              <VaccineSummary
                total={summary.total}
                upToDate={summary.upToDate}
                overdue={summary.overdue}
                next={summary.next}
                oldestOverdue={summary.oldestOverdue}
              />
            )}

            <FilterChips
              label="Filtrar por estado"
              options={FILTERS}
              value={filter}
              onChange={(next) => {
                setFilter(next);
                setPage(1);
              }}
            />

            {loading ? (
              <ListSkeleton label="Cargando las vacunas" />
            ) : (
              <>
                {visible.length === 0 ? (
                  <p className={`py-6 text-center text-sm ${pageText.secondary}`}>No hay vacunas con este estado.</p>
                ) : (
                  <ul className="flex flex-col gap-2.5">
                    {visible.map((vaccine) => (
                      <VaccineRow key={vaccine.id} vaccine={vaccine} status={vaccineStatus(vaccine)} />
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
              </>
            )}
          </>
        )}
      </AgendaSection>
    </AgendaCanvas>
  );
}
