'use client';

import Link from 'next/link';
import { DetailRow, DetailSection, sectionAction } from '@/components/pets/DetailSection';
import { Badge } from '@/components/ui';
import { useMedications } from '@/hooks/useMedications';
import { MEDICATION_STATUS_LABEL, MEDICATION_STATUS_TONE } from './medicationStatus';

/** Resumen de medicamentos en el detalle: <PetMedicationList petId={id} /> */
export function PetMedicationList({ petId }: { petId: number }) {
  const { items, loading, error } = useMedications({ petId, page: 1, limit: 3 });

  return (
    <DetailSection
      title="Medicamentos"
      action={
        <Link href={`/pets/${petId}/medications`} className={sectionAction}>
          Ver todos
        </Link>
      }
      loading={loading}
      error={error}
      empty={items.length === 0 && 'Esta mascota no tiene medicamentos registrados.'}
    >
      {items.map((medication) => (
        <DetailRow
          key={medication.id}
          title={medication.name}
          subtitle={`${medication.dose} · ${medication.schedule}`}
          badge={
            <Badge tone={MEDICATION_STATUS_TONE[medication.status]}>
              {MEDICATION_STATUS_LABEL[medication.status]}
            </Badge>
          }
        />
      ))}
    </DetailSection>
  );
}
