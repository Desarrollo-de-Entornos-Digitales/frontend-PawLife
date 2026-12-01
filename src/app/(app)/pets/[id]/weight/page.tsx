'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { buttons, pageText, surface } from '@/components/agenda/styles';
import { BackLink } from '@/components/layout/BackLink';
import { Pagination } from '@/components/ui';
import { WeightChart } from '@/components/weight/WeightChart';
import { WeightForm } from '@/components/weight/WeightForm';
import { WeightRow } from '@/components/weight/WeightRow';
import { WeightStats } from '@/components/weight/WeightStats';
import { formatKg, inRange, latestRecord, withDeltas, type WeightRange } from '@/components/weight/weight-display';
import { usePet } from '@/hooks/usePet';
import { useWeightRecords } from '@/hooks/useWeightRecords';
import { formatDay } from '@/lib/day';
import { hasPermission } from '@/lib/permissions';

const RANGES: readonly { value: WeightRange; label: string }[] = [
  { value: '3M', label: '3M' },
  { value: '6M', label: '6M' },
  { value: '1A', label: '1A' },
];

// El backend no pagina /weight-records, así que se pagina aquí.
const PAGE_SIZE = 6;

/** Peso de una mascota: tarjetas, gráfica e historial. Solo consultar y crear. */
export default function PetWeightPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  // Ocultar el botón es experiencia de usuario; quien protege es el backend (403).
  const canCreate = hasPermission('CREATE_WEIGHT_RECORD');

  const [reloadToken, setReloadToken] = useState(0);
  const { pet } = usePet(petId);
  const { records, loading, error } = useWeightRecords(petId, reloadToken);

  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [range, setRange] = useState<WeightRange>('6M');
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
        <WeightForm
          petId={petId}
          petName={petName}
          onClose={() => setCreating(false)}
          onSaved={(message) => {
            setCreating(false);
            setNotice(message);
            setPage(1);
            reload();
          }}
        />
      </AgendaCanvas>
    );
  }

  const entries = withDeltas(records);
  const latest = latestRecord(records);
  const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = entries.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <AgendaCanvas>
      <AgendaSection
        back={<BackLink href={`/pets/${petId}`}>Volver al detalle de {petName}</BackLink>}
        title={`Peso de ${petName}`}
        subtitle={
          latest
            ? `Último registro: ${formatKg(latest.weightKg)} · ${formatDay(latest.measurementDate)}`
            : 'Cómo ha cambiado su peso con el tiempo.'
        }
        notice={notice}
        action={
          canCreate &&
          !error && (
            <button
              type="button"
              className={buttons.gold}
              onClick={() => {
                setNotice(null);
                setCreating(true);
              }}
            >
              + Registrar peso
            </button>
          )
        }
      >
        {error ? (
          <StateMessage
            art="error"
            title="No pudimos cargar el peso"
            text="Revisa tu conexión e inténtalo de nuevo."
            actionLabel="Reintentar"
            onAction={reload}
          />
        ) : !loading && records.length === 0 ? (
          <StateMessage
            art="empty"
            title={`${petName} aún no tiene pesos`}
            text={canCreate ? 'Registra el primero para ver su evolución.' : 'Cuando se registre un peso, aparecerá aquí.'}
            actionLabel={canCreate ? 'Registrar peso' : undefined}
            onAction={() => setCreating(true)}
          />
        ) : loading ? (
          <ListSkeleton label="Cargando el peso" />
        ) : (
          <>
            {/* El rango ideal no viene del backend todavía: ver WeightStats. */}
            <WeightStats records={records} ideal={null} />

            <section className={`flex flex-col gap-4 p-4 md:p-6 ${surface}`}>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-medium leading-7">Evolución del peso</h2>
                <FilterChips label="Rango de la gráfica" options={RANGES} value={range} onChange={setRange} onCard />
              </header>
              <WeightChart records={inRange(records, range)} ideal={null} />
            </section>

            <section className="flex flex-col gap-2.5">
              <header className="flex items-baseline gap-2">
                <h2 className={`font-display text-xl font-medium leading-7 ${pageText.title}`}>Historial de registros</h2>
                <span className={`text-xs ${pageText.secondary}`}>
                  {entries.length} {entries.length === 1 ? 'registro' : 'registros'}
                </span>
              </header>
              <ul className="flex flex-col gap-2.5">
                {visible.map((entry) => (
                  <WeightRow key={entry.record.id} entry={entry} />
                ))}
              </ul>
              <div className="pt-3 empty:hidden">
                <Pagination
                  page={currentPage}
                  totalPages={totalPages}
                  total={entries.length}
                  limit={PAGE_SIZE}
                  onPageChange={setPage}
                />
              </div>
            </section>
          </>
        )}
      </AgendaSection>
    </AgendaCanvas>
  );
}
