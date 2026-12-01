'use client';

import Link from 'next/link';
import { DetailSection, sectionAction } from '@/components/pets/DetailSection';
import { useVaccines } from '@/hooks/useVaccines';
import { hasPermission } from '@/lib/permissions';
import { VaccineItem } from './VaccineItem';
import { sortVaccines } from './vaccine-display';

/** Vacunas de una mascota. Se monta en el detalle: <VaccineList petId={id} /> */
export function VaccineList({ petId }: { petId: number }) {
  const { vaccines, loading, error } = useVaccines(petId);
  // Quien puede registrar ve «+ Agregar»; el resto, el historial completo.
  const canCreate = hasPermission('CREATE_VACCINE');

  return (
    <DetailSection
      title="Vacunas"
      action={
        <Link href={`/pets/${petId}/vaccines`} className={sectionAction}>
          {canCreate ? '+ Agregar' : 'Ver todas'}
        </Link>
      }
      loading={loading}
      error={error}
      empty={vaccines.length === 0 && 'Esta mascota no tiene vacunas registradas.'}
    >
      {sortVaccines(vaccines)
        .slice(0, 3)
        .map((vaccine) => (
          <VaccineItem key={vaccine.id} vaccine={vaccine} />
        ))}
    </DetailSection>
  );
}
