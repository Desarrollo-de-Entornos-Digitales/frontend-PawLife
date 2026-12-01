'use client';

import Link from 'next/link';
import { Alert, Badge, Card, CardBody, CardHeader, Skeleton } from '@/components/ui';
import { useMedications } from '@/hooks/useMedications';
import { MEDICATION_STATUS_LABEL, MEDICATION_STATUS_TONE } from './medicationStatus';

/** Resumen de medicamentos en el detalle: <PetMedicationList petId={id} /> */
export function PetMedicationList({ petId }: { petId: number }) {
  const { items, meta, loading, error } = useMedications({ petId, page: 1, limit: 3 });
  const total = meta?.total ?? 0;

  return (
    <Card>
      <CardHeader
        title="Medicamentos"
        subtitle={loading || error ? undefined : `${total} ${total === 1 ? 'registrado' : 'registrados'}`}
        action={
          <Link
            href={`/pets/${petId}/medications`}
            className="text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
          >
            Ver todos
          </Link>
        }
      />
      <CardBody>
        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}

        {!loading && error && <Alert tone="error">{error}</Alert>}

        {!loading && !error && items.length === 0 && (
          <p className="text-sm text-navy-500">Esta mascota no tiene medicamentos registrados.</p>
        )}

        {!loading && !error && items.length > 0 && (
          <ul className="space-y-2">
            {items.map((medication) => (
              <li
                key={medication.id}
                className="flex items-center justify-between gap-4 rounded-lg border border-navy-100 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-navy-900">{medication.name}</p>
                  <p className="truncate text-xs text-navy-500">
                    {medication.dose} · {medication.schedule}
                  </p>
                </div>
                <Badge tone={MEDICATION_STATUS_TONE[medication.status]}>
                  {MEDICATION_STATUS_LABEL[medication.status]}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}
