import { EmptyState, Skeleton } from '@/components/ui';
import { PetCard } from './PetCard';
import type { Pet } from '@/types/pet';

interface PetGridProps {
  pets: Pet[];
  loading?: boolean;
}

/**
 * Rejilla del feed. Tres columnas en escritorio, como el prototipo, con
 * esqueletos del mismo tamaño que las tarjetas mientras carga.
 */
const GRID = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';

export function PetGrid({ pets, loading = false }: PetGridProps) {
  if (loading) {
    return (
      <div className={GRID}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-xl bg-white shadow-card">
            <Skeleton className="aspect-[389/165] w-full rounded-none" />
            <div className="space-y-2.5 px-5 py-4">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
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
    <div className={GRID}>
      {pets.map((pet) => (
        <PetCard key={pet.id} pet={pet} />
      ))}
      <AddPetSlot />
    </div>
  );
}

/**
 * Hueco punteado para agregar una mascota, como el tercer espacio del
 * prototipo. Todavía no navega porque la pantalla de creación está pendiente.
 */
function AddPetSlot() {
  return (
    <div
      aria-hidden="true"
      title="Pantalla pendiente"
      className="flex min-h-[260px] items-center justify-center rounded-xl border-2 border-dashed border-navy-300 bg-white/40"
    >
      <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-navy-50 text-3xl font-light text-navy-500">
        +
      </span>
    </div>
  );
}
