import { EmptyState, Skeleton } from '@/components/ui';
import { PetCard } from './PetCard';
import type { Pet } from '@/types/pet';

interface PetGridProps {
  pets: Pet[];
  loading?: boolean;
  /** Abre el formulario de registro desde el hueco punteado del final. */
  onAddPet?: () => void;
}

/**
 * Rejilla del feed. Tres columnas en escritorio, como el prototipo, con
 * esqueletos del mismo tamaño que las tarjetas mientras carga.
 */
const GRID = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';

export function PetGrid({ pets, loading = false, onAddPet }: PetGridProps) {
  if (loading) {
    return (
      <div className={GRID}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-xl bg-white shadow-card">
            <Skeleton className="aspect-[279/150] w-full rounded-none" />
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
      {onAddPet && <AddPetSlot onClick={onAddPet} />}
    </div>
  );
}

/** Hueco punteado para agregar una mascota, como el tercer espacio del prototipo. */
function AddPetSlot({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Agregar mascota"
      className="group flex min-h-[260px] items-center justify-center rounded-xl border-2 border-dashed border-navy-300 bg-white/40 transition-colors hover:border-navy-500 hover:bg-white/70 dark:border-navy-300 dark:bg-white/10 dark:hover:bg-white/15"
    >
      <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-navy-50 text-3xl font-light text-navy-500 transition-colors group-hover:bg-gold-100 group-hover:text-navy-900 dark:bg-navy-700 dark:text-cream-100 dark:group-hover:bg-cream-100 dark:group-hover:text-navy-900">
        +
      </span>
    </button>
  );
}
