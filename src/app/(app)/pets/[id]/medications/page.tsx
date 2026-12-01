'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { AgendaCanvas, AgendaSection, AgendaTop } from '@/components/agenda/AgendaScreen';
import { FilterChips } from '@/components/agenda/FilterChips';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { Icon } from '@/components/agenda/icons';
import { buttons, glassPanel, pageText } from '@/components/agenda/styles';
import { BackLink } from '@/components/layout/BackLink';
import { Pagination } from '@/components/ui';
import { MedicationForm, type MedicationFormValues } from '@/components/medications/MedicationForm';
import { MedicationRow } from '@/components/medications/MedicationRow';
import { useMedications } from '@/hooks/useMedications';
import { usePet } from '@/hooks/usePet';
import { ApiError } from '@/lib/api';
import { hasPermission } from '@/lib/permissions';
import { medicationsService } from '@/services/medications.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { MedicationCatalogItem, MedicationStatus } from '@/types/medication';

// «all» no existe en el backend: significa no mandar el filtro de estado.
type Filter = MedicationStatus | 'all';

const FILTERS: readonly { value: Filter; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'active', label: 'Activos' },
    { value: 'completed', label: 'Completados' },
    { value: 'discontinued', label: 'Suspendidos' },
];

function notify(kind: 'success' | 'error', message: string) {
    useNotificationsStore.getState().addNotification(kind, message);
}

export default function MedicationsPage() {
    const params = useParams<{ id: string }>();
    const petId = Number(params.id);
    const canCreate = hasPermission('CREATE_PET_MEDICATION');
    const canSuspend = hasPermission('UPDATE_PET_MEDICATION');

    const { pet } = usePet(petId);
    const [filter, setFilter] = useState<Filter>('all');
    const [page, setPage] = useState(1);
    const [reloadToken, setReloadToken] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [catalog, setCatalog] = useState<MedicationCatalogItem[]>([]);

    const status = filter === 'all' ? undefined : filter;
    const { items, meta, loading, error } = useMedications({ petId, status, page, reloadToken });
    const total = meta?.total ?? 0;

  // El catálogo solo lo necesita quien puede registrar.
    useEffect(() => {
    if (!canCreate) return;
    medicationsService
        .catalog()
        .then(setCatalog)
        .catch((err: unknown) => {
        setCatalog([]);
        notify('error', err instanceof ApiError ? err.message : 'No se pudo cargar el catálogo de medicamentos');
        });
    }, [canCreate]);

    function changeFilter(next: Filter) {
    setFilter(next);
    setPage(1); // evita quedar en una página que ya no existe
    }

    function reload() {
    setReloadToken((n) => n + 1);
    }

    async function handleCreate(values: MedicationFormValues) {
    setSubmitting(true);
    try {
        await medicationsService.create({
        petId,
        medicationCatalogId: Number(values.medicationCatalogId),
        dose: values.dose.trim(),
        schedule: values.schedule.trim(),
        startDate: values.startDate || undefined,
        endDate: values.endDate || undefined,
        status: values.status,
        });
        notify('success', 'Medicamento registrado');
        setShowForm(false);
        setPage(1);
        reload();
    } catch (err) {
        notify('error', err instanceof ApiError ? err.message : 'No se pudo registrar el medicamento');
    } finally {
        setSubmitting(false);
    }
    }

    async function handleSuspend(id: number) {
    try {
        await medicationsService.suspend(id);
        notify('success', 'Medicamento suspendido');
        reload();
    } catch (err) {
        notify('error', err instanceof ApiError ? err.message : 'No se pudo suspender el medicamento');
    }
    }

    const petName = pet?.name ?? 'la mascota';

  // En Figma el formulario es una pantalla aparte.
    if (canCreate && showForm) {
    return (
        <AgendaCanvas>
        <AgendaTop>
            <button
            type="button"
            onClick={() => setShowForm(false)}
            className={`inline-flex items-center gap-1 text-sm leading-[22px] ${pageText.secondary}`}
            >
            <Icon name="chevronLeft" />
            Volver a medicamentos
            </button>
        </AgendaTop>
        <section className={`md:px-8 md:py-10 ${glassPanel}`}>
            <MedicationForm
            petName={pet?.name}
            catalog={catalog}
            submitting={submitting}
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
            />
        </section>
        </AgendaCanvas>
    );
    }

    const addButton = canCreate && !error && (
    <button type="button" className={buttons.gold} onClick={() => setShowForm(true)}>
        + Agregar medicamento
    </button>
    );

    return (
    <AgendaCanvas>
        <AgendaSection
        back={<BackLink href={`/pets/${petId}`}>Volver al detalle de {petName}</BackLink>}
        title={`Medicamentos de ${petName}`}
        subtitle={
            error
            ? 'No pudimos cargar la lista'
            : loading
                ? 'Cargando…'
                : `${total} ${total === 1 ? 'medicamento registrado' : 'medicamentos registrados'}`
        }
        action={addButton}
        >
        <FilterChips label="Filtrar por estado" options={FILTERS} value={filter} onChange={changeFilter} />

        {loading && <ListSkeleton label="Cargando los medicamentos" />}

        {error && (
            <StateMessage
            art="error"
            title="No pudimos cargar la lista"
            text={error}
            actionLabel="Reintentar"
            onAction={reload}
            />
        )}

        {!loading && !error && items.length === 0 && (
            <StateMessage
            art="empty"
            title="Sin medicamentos"
            text={
                filter === 'all'
                ? 'Esta mascota aún no tiene medicamentos registrados.'
                : 'No hay medicamentos con este estado.'
            }
            actionLabel={canCreate ? 'Agregar medicamento' : undefined}
            onAction={() => setShowForm(true)}
            />
        )}

        {!loading && !error && items.length > 0 && (
            <ul className="flex flex-col gap-2.5">
            {items.map((m) => (
                <MedicationRow key={m.id} medication={m} onSuspend={canSuspend ? handleSuspend : undefined} />
            ))}
            </ul>
        )}

        {meta && !error && (
            <Pagination page={page} totalPages={meta.totalPages} total={meta.total} limit={meta.limit} onPageChange={setPage} />
        )}
        </AgendaSection>
    </AgendaCanvas>
    );
}
