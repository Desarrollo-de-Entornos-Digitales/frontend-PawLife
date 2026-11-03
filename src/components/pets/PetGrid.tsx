import { Card, CardBody, EmptyState, Skeleton } from '@/components/ui';
import { PetCard } from './PetCard';
import type { Pet } from '@/types/pet';

interface PetGridProps {
  pets: Pet[];
  loading?: boolean;
}

/** Rejilla del feed: muestra skeletons al cargar y un estado vacío si no hay nada. */
export function PetGrid({ pets, loading = false }: PetGridProps) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card key={index}>
            <CardBody>
              <div className="flex items-center gap-3">
                <Skeleton className="h-14 w-14 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    );
  }

  if (pets.length === 0) {
    return (
      <EmptyState
        title="No hay mascotas para mostrar"
        description="Prueba cambiando los filtros o la búsqueda."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {pets.map((pet) => (
        <PetCard key={pet.id} pet={pet} />
      ))}
    </div>
  );
}
