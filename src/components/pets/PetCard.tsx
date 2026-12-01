import Link from 'next/link';
import { ageInYears, SEX_LABEL, SPECIES_LABEL } from '@/lib/formatters';
import type { Pet } from '@/types/pet';

/**
 * Tarjeta de una mascota en el feed, siguiendo el prototipo: foto arriba con
 * acceso directo al álbum, y debajo el nombre, la especie con el sexo, la raza
 * con la edad y los botones de peso y editar.
 */
export function PetCard({ pet }: { pet: Pet }) {
  const photo = pet.photos?.[0]?.url;
  const years = ageInYears(pet.birthDate);

  const meta = [pet.breed, years !== null ? `${years} ${years === 1 ? 'año' : 'años'}` : null]
    .filter(Boolean)
    .join(' · ');

  return (
    <article className="group overflow-hidden rounded-xl bg-white shadow-card transition-[transform,box-shadow] duration-200 ease-[var(--ease-out-strong)] hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="relative aspect-[389/165] w-full overflow-hidden bg-navy-50">
        <Link
          href={`/pets/${pet.id}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full"
        >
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
        </Link>

        <Link
          href={`/pets/${pet.id}/album`}
          aria-label={`Álbum de ${pet.name}`}
          className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900 shadow-card transition-colors hover:bg-cream-100"
        >
          <BookIcon />
          <span>Álbum</span>
        </Link>
      </div>

      <div className="space-y-2 px-5 py-4">
        <Link
          href={`/pets/${pet.id}`}
          className="block font-display text-xl font-semibold leading-tight text-navy-900 transition-colors hover:text-navy-700"
        >
          {pet.name}
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-sm text-navy-500">{SPECIES_LABEL[pet.species]}</span>
          {pet.sex && (
            <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-700">
              {SEX_LABEL[pet.sex]}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <p className="min-w-0 truncate text-sm text-navy-500">{meta || 'Sin raza registrada'}</p>
          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              href={`/pets/${pet.id}/weight`}
              aria-label={`Peso de ${pet.name}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-900 transition-colors hover:bg-gold-100"
            >
              <ScaleIcon />
              <span>Peso</span>
            </Link>
            <Link
              href={`/pets/${pet.id}/edit`}
              aria-label={`Editar ${pet.name}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-900 transition-colors hover:bg-gold-100"
            >
              <PencilIcon />
              <span>Editar</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Ícono de libro abierto para el acceso al álbum. */
function BookIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

/** Ícono de balanza para el acceso al peso. */
function ScaleIcon() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 9a4 4 0 0 1 8 0" />
      <path d="m12 9 2-2" />
    </svg>
  );
}

/** Ícono de lápiz para el botón de editar. */
function PencilIcon() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </svg>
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