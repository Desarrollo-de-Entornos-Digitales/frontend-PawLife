import Image from 'next/image';
import Link from 'next/link';
import { AppointmentList } from '@/components/appointments/AppointmentList';
import { surface } from '@/components/agenda/styles';
import { PetMedicationList } from '@/components/medications/PetMedicationList';
import { VaccineList } from '@/components/vaccines/VaccineList';
import { formatDayLong } from '@/lib/day';
import { ageInYears, SEX_LABEL, SPECIES_LABEL } from '@/lib/formatters';
import { isVeterinarian } from '@/lib/permissions';
import type { Pet, PetSpecies } from '@/types/pet';

const SPECIES_EMOJI: Record<PetSpecies, string> = {
  dog: '🐶',
  cat: '🐱',
  bird: '🐦',
  rabbit: '🐰',
  other: '🐾',
};

const PILL = 'rounded-full px-3 py-[5px] text-xs leading-[18px]';
const ACTION =
  'rounded-full border-[1.5px] border-navy-100 px-3.5 py-1.5 text-xs font-semibold text-navy-900 transition-[scale,background-color] duration-160 ease-out-strong hover:bg-navy-50 active:scale-[0.97]';

/** Detalle de una mascota: su ficha, vacunas, citas y medicamentos. */
export function PetDetail({ pet }: { pet: Pet }) {
  const age = ageInYears(pet.birthDate);
  const photo = pet.photos?.[0]?.url;

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className={`flex flex-col gap-5 p-4 md:flex-row md:items-center md:gap-6 md:p-6 ${surface}`}>
        <div className="flex h-[180px] w-full shrink-0 items-center justify-center overflow-hidden rounded-md bg-gold-100 md:size-[220px]">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={pet.name} className="h-full w-full object-cover" />
          ) : (
            <Image src="/pets/edit-cat.svg" alt="" width={150} height={132} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[32px] font-semibold leading-10">{pet.name}</h1>

          <div className="mt-2.5 flex flex-wrap gap-2">
            <span className={`${PILL} bg-gold-100`}>
              <span aria-hidden="true">{SPECIES_EMOJI[pet.species]} </span>
              {SPECIES_LABEL[pet.species]}
            </span>
            {pet.sex && <span className={`${PILL} bg-navy-50 text-navy-500`}>{SEX_LABEL[pet.sex]}</span>}
            <span className={`${PILL} ${pet.active ? 'bg-green-100 text-green-600' : 'bg-navy-50 text-navy-500'}`}>
              {pet.active ? 'Activo' : 'Inactivo'}
            </span>
          </div>

          <dl className="mt-2.5 space-y-1 text-sm leading-[22px]">
            <Fact label="Raza" value={pet.breed ?? 'Sin raza registrada'} />
            <Fact label="Fecha de nacimiento" value={pet.birthDate ? formatDayLong(pet.birthDate) : '—'} />
            <Fact label="Edad" value={age === null ? '—' : `${age} ${age === 1 ? 'año' : 'años'}`} />
            {/* El dueño solo le sirve al veterinario: quien es dueño ya se conoce. */}
            {isVeterinarian() && <Fact label="Dueño" value={pet.owner?.name ?? '—'} />}
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={`/pets/${pet.id}/edit`} className={ACTION}>
              Editar mascota
            </Link>
            <Link href={`/pets/${pet.id}/album`} className={ACTION}>
              Álbum de fotos
            </Link>
            <Link href={`/pets/${pet.id}/weight`} className={ACTION}>
              Peso
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
        <VaccineList petId={pet.id} />
        <AppointmentList petId={pet.id} />
      </div>

      <PetMedicationList petId={pet.id} />
    </div>
  );
}

/** Un renglón de la ficha: etiqueta tenue y valor. */
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap gap-x-1.5">
      <dt className="text-navy-300">{label}:</dt>
      <dd>{value}</dd>
    </div>
  );
}
