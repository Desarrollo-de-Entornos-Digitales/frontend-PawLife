'use client';

import { useParams } from 'next/navigation';
import { AgendaCanvas, AgendaTop } from '@/components/agenda/AgendaScreen';
import { glassPanel } from '@/components/agenda/styles';
import { BackLink } from '@/components/layout/BackLink';
import { PetDetail } from '@/components/pets/PetDetail';
import { Alert, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';

/** Detalle de una mascota. El id viene de la ruta /pets/[id]. */
export default function PetDetailPage() {
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const { pet, loading, error } = usePet(petId);

  return (
    <AgendaCanvas>
      <AgendaTop>
        <BackLink href="/feed">Volver a mis mascotas</BackLink>
      </AgendaTop>

      {petId === null ? (
        <Alert tone="error">El identificador de la mascota no es válido.</Alert>
      ) : loading ? (
        <div className="space-y-4">
          <Skeleton className="h-[268px] w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      ) : error ? (
        <Alert tone="error">{error}</Alert>
      ) : !pet ? (
        <Alert tone="info">No encontramos esta mascota.</Alert>
      ) : (
        <div className={`md:min-h-[630px] md:p-8 ${glassPanel}`}>
          <PetDetail pet={pet} />
        </div>
      )}
    </AgendaCanvas>
  );
}
