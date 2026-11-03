import Link from 'next/link';
import type { Pet } from '@/types/pet';

const SPECIES_LABEL: Record<Pet['species'], string> = {
  dog: 'Perro',
  cat: 'Gato',
  bird: 'Ave',
  rabbit: 'Conejo',
  other: 'Otro',
};

const SEX_LABEL: Record<NonNullable<Pet['sex']>, string> = {
  male: 'Macho',
  female: 'Hembra',
};

/** Edad en años a partir de la fecha de nacimiento. */
function ageInYears(birthDate: string | null): number | null {
  if (!birthDate) return null;
  const born = new Date(birthDate);
  if (Number.isNaN(born.getTime())) return null;
  const months =
    (new Date().getFullYear() - born.getFullYear()) * 12 +
    (new Date().getMonth() - born.getMonth());
  return months < 0 ? null : Math.floor(months / 12);
}

/**
 * Tarjeta de una mascota en el feed, siguiendo el prototipo: foto arriba y
 * debajo el nombre, la especie con el sexo, y la raza con la edad.
 */
export function PetCard({ pet }: { pet: Pet }) {
  const photo = pet.photos?.[0]?.url;
  const years = ageInYears(pet.birthDate);

  const meta = [pet.breed, years !== null ? `${years} ${years === 1 ? 'año' : 'años'}` : null]
    .filter(Boolean)
    .join(' · ');

  return (
    <Link
      href={`/pets/${pet.id}`}
      className="group block overflow-hidden rounded-xl bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="aspect-[389/165] w-full overflow-hidden bg-navy-50">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={pet.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-navy-300">
            <PawIcon />
          </div>
        )}
      </div>

      <div className="space-y-2 px-5 py-4">
        <p className="font-display text-xl font-semibold leading-tight text-navy-900">{pet.name}</p>

        <div className="flex items-center gap-2">
          <span className="text-sm text-navy-500">{SPECIES_LABEL[pet.species]}</span>
          {pet.sex && (
            <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-700">
              {SEX_LABEL[pet.sex]}
            </span>
          )}
        </div>

        <p className="text-sm text-navy-500">{meta || 'Sin raza registrada'}</p>
      </div>
    </Link>
  );
}

/** Marcador cuando la mascota no tiene foto. */
function PawIcon() {
  return (
    <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="7" cy="8" r="2.1" />
      <circle cx="12" cy="6.2" r="2.1" />
      <circle cx="17" cy="8" r="2.1" />
      <circle cx="19.4" cy="12.6" r="1.9" />
      <path d="M12 11.2c2.7 0 5 2.2 5 4.6 0 1.7-1.3 2.9-3 2.9-.9 0-1.5-.3-2-.3s-1.1.3-2 .3c-1.7 0-3-1.2-3-2.9 0-2.4 2.3-4.6 5-4.6Z" />
    </svg>
  );
}
