'use client';

import { useParams } from 'next/navigation';
import { PetDetail } from '@/components/pets/PetDetail';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';

/** Detalle de una mascota. El id viene de la ruta /pets/[id]. */
const SHELL = 'mx-auto w-full max-w-5xl px-4 py-6 sm:px-6';

export default function PetDetailPage() {
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const { pet, loading, error } = usePet(petId);

  if (petId === null) {
    return <div className={SHELL}><Alert tone="error">El identificador de la mascota no es válido.</Alert></div>;
  }

  if (loading) {
    return (
      <div className={`${SHELL} space-y-4`}>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (error) return <div className={SHELL}><Alert tone="error">{error}</Alert></div>;
  if (!pet) return <div className={SHELL}><Alert tone="info">No encontramos esta mascota.</Alert></div>;

  return (
    <div className="flex-1 bg-cream-100 dark:bg-navy-900">
      <div className={SHELL}>
        <PetDetail pet={pet} />
      </div>
    </div>
  );
}
