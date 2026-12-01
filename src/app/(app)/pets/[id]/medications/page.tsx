'use client';

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button, EmptyState, Pagination, Skeleton } from '@/components/ui';
import { PageBackground } from '@/components/ui/PageBackground';
import { MedicationForm, type MedicationFormValues } from '@/components/medications/MedicationForm';
import { MedicationRow } from '@/components/medications/MedicationRow';
import { useMedications } from '@/hooks/useMedications';
import { usePet } from '@/hooks/usePet';
import { ApiError } from '@/lib/api';
import { hasPermission } from '@/lib/permissions';
import { medicationsService } from '@/services/medications.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { MedicationCatalogItem, MedicationStatus } from '@/types/medication';

type Filter = MedicationStatus | undefined;

const FILTERS: { label: string; value: Filter }[] = [
    { label: 'Todos', value: undefined },
    { label: 'Activos', value: 'active' },
    { label: 'Completados', value: 'completed' },
    { label: 'Suspendidos', value: 'discontinued' },
];

const BACK_LINK = 'text-sm text-navy-500 hover:text-navy-900 dark:text-cream-100';

// Las ilustraciones ya viven en public/agenda, con versión clara y oscura.
const CAT_EMPTY = { light: '/agenda/sleeping-cat.png', dark: '/agenda/sleeping-cat-dark.png' };
const CAT_ERROR = { light: '/agenda/alert-cat.png', dark: '/agenda/alert-cat-dark.png' };

function notify(kind: 'success' | 'error', message: string) {
    useNotificationsStore.getState().addNotification(kind, message);
}

/** Fondo del Figma + contenido centrado. Lo usan la lista y el formulario. */
function PageShell({ children }: { children: ReactNode }) {
    return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-cream-100 dark:bg-navy-900">
        <PageBackground />
        <main className="relative z-10 mx-auto max-w-5xl space-y-6 p-6">{children}</main>
    </div>
    );
}

/** Gato de los estados vacío y error: muestra la versión según el tema. */
function StateCat({ light, dark }: { light: string; dark: string }) {
    return (
    <>
        <img alt="" src={light} className="mx-auto h-36 w-auto dark:hidden" />
        <img alt="" src={dark} className="mx-auto hidden h-36 w-auto dark:block" />
    </>
    );
}

export default function MedicationsPage() {
    const params = useParams<{ id: string }>();
    const petId = Number(params.id);
    const canCreate = hasPermission('CREATE_PET_MEDICATION');
    const canSuspend = hasPermission('UPDATE_PET_MEDICATION');

    const { pet } = usePet(petId);
    const [status, setStatus] = useState<Filter>(undefined);
    const [page, setPage] = useState(1);
    const [reloadToken, setReloadToken] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [catalog, setCatalog] = useState<MedicationCatalogItem[]>([]);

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
    setStatus(next);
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

  // En Figma el formulario es una pantalla aparte.
    if (canCreate && showForm) {
    return (
        <PageShell>
        <button type="button" onClick={() => setShowForm(false)} className={BACK_LINK}>
            ← Volver a medicamentos
        </button>
        <section className="rounded-[9px] bg-white/10 p-4 sm:p-10">
            <MedicationForm
            petName={pet?.name}
            catalog={catalog}
            submitting={submitting}
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
            />
        </section>
        </PageShell>
    );
    }

    const addButton = canCreate ? (
    <Button variant="secondary" onClick={() => setShowForm(true)}>
        + Agregar medicamento
    </Button>
    ) : undefined;

    return (
    <PageShell>
        <Link href={`/pets/${petId}`} className={BACK_LINK}>
        ← Volver al detalle de {pet?.name ?? 'la mascota'}
        </Link>

        <section className="min-h-[630px] space-y-6 rounded-[9px] bg-white/10 px-8 pb-10 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
            <h1 className="font-display text-[32px] font-semibold leading-10 text-navy-900 dark:text-cream-100">
                Medicamentos de {pet?.name ?? ''}
            </h1>
            <p className="font-medium text-navy-500 dark:text-cream-100">
                {error
                ? 'No pudimos cargar la lista'
                : `${total} ${total === 1 ? 'medicamento registrado' : 'medicamentos registrados'}`}
            </p>
            </div>
            {addButton}
        </div>

        <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
            <button
                key={f.label}
                type="button"
                onClick={() => changeFilter(f.value)}
                className={`rounded-full border-[1.5px] px-4 py-[9px] text-sm transition-[transform,background-color] duration-150 active:scale-[0.97] ${
                status === f.value
                    ? 'border-navy-900 bg-navy-900 text-cream-100 dark:border-white dark:bg-white dark:text-navy-900'
                    : 'border-navy-100 bg-white text-navy-500 dark:border-navy-300 dark:bg-navy-900 dark:text-white'
                }`}
            >
                {f.label}
            </button>
            ))}
        </div>

        {loading && (
            <div className="flex flex-col gap-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-[70px] w-full rounded-lg" />
            ))}
            </div>
        )}

        {error && (
            <div className="space-y-4">
            <StateCat {...CAT_ERROR} />
            <EmptyState
                title="No pudimos cargar la lista"
                description={error}
                action={
                <Button variant="outline" onClick={reload}>
                    Reintentar
                </Button>
                }
            />
            </div>
        )}

        {!loading && !error && items.length === 0 && (
            <div className="space-y-4">
            <StateCat {...CAT_EMPTY} />
            <EmptyState title="Esta mascota aún no tiene medicamentos registrados." action={addButton} />
            </div>
        )}

        {!loading && !error && items.length > 0 && (
            <ul className="flex flex-col gap-2.5">
            {items.map((m) => (
                <MedicationRow key={m.id} medication={m} onSuspend={canSuspend ? handleSuspend : undefined} />
            ))}
            </ul>
        )}

        {meta && (
            <Pagination page={page} totalPages={meta.totalPages} total={meta.total} limit={meta.limit} onPageChange={setPage} />
        )}
        </section>
        </PageShell>
    );
}