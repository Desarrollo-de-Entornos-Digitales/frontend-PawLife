
'use client';

import { useEffect, useState } from 'react';
import { vaccinesService } from '@/services/vaccines.service';
import { ApiError } from '@/lib/api';
import type { Vaccine } from '@/types/vaccine';

interface Settled {
  key: number;
  request: number;
  vaccines: Vaccine[];
  error: string | null;
}

export function useVaccines(petId: number | null) {
  const [settled, setSettled] = useState<Settled | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (petId === null) return;

    let cancelled = false;
    const currentPetId = petId;
    const currentRequest = refreshCount;

    vaccinesService
      .listByPet(currentPetId)
      .then((vaccines) => {
        if (!cancelled) {
          setSettled({
            key: currentPetId,
            request: currentRequest,
            vaccines,
            error: null,
          });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setSettled({
            key: currentPetId,
            request: currentRequest,
            vaccines: [],
            error:
              err instanceof ApiError
                ? err.message
                : 'No se pudieron cargar las vacunas.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [petId, refreshCount]);

  const loading =
    petId !== null &&
    (settled?.key !== petId || settled?.request !== refreshCount);

  return {
    vaccines:
      settled?.key === petId ? settled.vaccines : [],
    loading,
    error:
      loading || settled?.key !== petId
        ? null
        : settled.error,
    refetch: () => setRefreshCount((count) => count + 1),
  };
}
