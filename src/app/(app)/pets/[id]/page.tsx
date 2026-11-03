'use client';

import { useParams } from 'next/navigation';
import { PetDetail } from '@/components/pets/PetDetail';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';

/** Detalle de una mascota. El id viene de la ruta /pets/[id]. */
export default function PetDetailPage() {
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const { pet, loading, error } = usePet(petId);

  if (petId === null) {
    return <Alert tone="error">El identificador de la mascota no es válido.</Alert>;
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (error) return <Alert tone="error">{error}</Alert>;
  if (!pet) return <Alert tone="info">No encontramos esta mascota.</Alert>;

  return <PetDetail pet={pet} />;
}
