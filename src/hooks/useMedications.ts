'use client';

import { useEffect, useState } from 'react';
import { medicationsService } from '@/services/medications.service';
import { ApiError } from '@/lib/api';
import type { PageMeta } from '@/types/api';
import type { Medication, MedicationStatus } from '@/types/medication';

interface UseMedicationsParams {
    petId: number;
    status?: MedicationStatus;
    page: number;
    limit?: number;
  /** Cambiar este número vuelve a pedir la lista (tras registrar o reintentar). */
    reloadToken?: number;
}

interface Settled {
    key: string;
    items: Medication[];
    meta: PageMeta | null;
    error: string | null;
}

export function useMedications({ petId, status, page, limit = 9, reloadToken = 0 }: UseMedicationsParams) {
    const [settled, setSettled] = useState<Settled | null>(null);

    const key = `${petId}|${status ?? ''}|${page}|${limit}|${reloadToken}`;

    useEffect(() => {
    let cancelled = false;

    medicationsService
        .listByPet(petId, { status, page, limit })
        .then((result) => {
        if (!cancelled) setSettled({ key, items: result.items, meta: result.meta, error: null });
        })
        .catch((err: unknown) => {
        if (cancelled) return;
        setSettled({
            key,
            items: [],
            meta: null,
            error: err instanceof ApiError ? err.message : 'No se pudieron cargar los medicamentos.',
        });
        });

    return () => {
        cancelled = true;
    };
    }, [key, petId, status, page, limit, reloadToken]);

    const loading = settled?.key !== key;

    return {
    items: settled?.items ?? [],
    meta: settled?.meta ?? null,
    loading,
    error: loading ? null : settled?.error ?? null,
    };
}