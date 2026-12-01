import Link from 'next/link';
import { Icon } from '@/components/agenda/icons';
import { rowBox } from '@/components/agenda/styles';
import { Avatar } from '@/components/ui';
import { SPECIES_LABEL } from '@/lib/formatters';
import type { Pet } from '@/types/pet';

/**
 * Lista de mascotas para elegir una. La usan las pantallas que dependen de una
 * mascota (hoy, Vacunas en la navbar): cada fila lleva a `hrefFor(pet)`.
 */
export function PetPicker({
  pets,
  hrefFor,
  actionLabel,
}: {
  pets: Pet[];
  hrefFor: (pet: Pet) => string;
  actionLabel: string;
}) {
  return (
    <ul className="flex flex-col gap-3">
      {pets.map((pet) => (
        <li key={pet.id}>
          <Link href={hrefFor(pet)} className={`${rowBox} flex items-center gap-4`}>
            <Avatar name={pet.name} src={pet.photos?.[0]?.url} size="lg" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-base font-medium leading-6">{pet.name}</span>
              <span className="truncate text-sm leading-[22px] text-navy-500">
                {SPECIES_LABEL[pet.species]}
                {pet.breed ? ` · ${pet.breed}` : ''}
              </span>
            </span>
            <span className="hidden items-center gap-1 text-sm font-medium text-navy-700 md:inline-flex">
              {actionLabel}
              <Icon name="chevronRight" />
            </span>
            <Icon name="chevronRight" className="text-navy-500 md:hidden" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
