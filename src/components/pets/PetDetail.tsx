import Link from 'next/link';
import { AppointmentList } from '@/components/appointments/AppointmentList';
import { VaccineList } from '@/components/vaccines/VaccineList';
import { Avatar, Badge, Card, CardBody, CardHeader } from '@/components/ui';
import { ageInYears, formatDate } from '@/lib/formatters';
import type { Pet } from '@/types/pet';

const SPECIES_LABEL: Record<Pet['species'], string> = {
  dog: 'Perro',
  cat: 'Gato',
  bird: 'Ave',
  rabbit: 'Conejo',
  other: 'Otro',
};

const SEX_LABEL: Record<'male' | 'female', string> = {
  male: 'Macho',
  female: 'Hembra',
};

/** Detalle de una mascota: sus datos más sus vacunas y sus citas. */
export function PetDetail({ pet }: { pet: Pet }) {
  const age = ageInYears(pet.birthDate);
  const photo = pet.photos?.[0]?.url;

  return (
    <div className="space-y-5">
      <Link href="/feed" className="inline-block text-sm text-navy-500 hover:text-navy-900">
        ← Volver al feed
      </Link>

      <Card>
        <CardHeader
          title={pet.name}
          subtitle={pet.breed ?? 'Sin raza registrada'}
          action={<Badge tone={pet.active ? 'success' : 'neutral'}>{pet.active ? 'Activa' : 'Inactiva'}</Badge>}
        />
        <CardBody>
          <div className="flex items-start gap-4">
            <Avatar name={pet.name} src={photo} size="lg" />
            <dl className="grid flex-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-navy-500">Especie</dt>
                <dd className="text-navy-900">{SPECIES_LABEL[pet.species]}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy-500">Sexo</dt>
                <dd className="text-navy-900">{pet.sex ? SEX_LABEL[pet.sex] : '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy-500">Nacimiento</dt>
                <dd className="text-navy-900">
                  {formatDate(pet.birthDate)}
                  {age !== null && ` (${age} ${age === 1 ? 'año' : 'años'})`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-navy-500">Dueño</dt>
                <dd className="text-navy-900">{pet.owner?.name ?? '—'}</dd>
              </div>
            </dl>
          </div>
        </CardBody>
      </Card>

      {/* Las dos features que arman Jisell y Luisa se montan aquí. */}
      <div className="grid gap-5 lg:grid-cols-2">
        <VaccineList petId={pet.id} />
        <AppointmentList petId={pet.id} />
      </div>
    </div>
  );
}
