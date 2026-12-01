'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppointmentList } from '@/components/appointments/AppointmentList';
import { PetMedicationList } from '@/components/medications/PetMedicationList';
import { VaccineList } from '@/components/vaccines/VaccineList';
import { Avatar, Badge, Card, CardBody, CardHeader } from '@/components/ui';
import { ageInYears, formatDate, SEX_LABEL, SPECIES_LABEL } from '@/lib/formatters';
import { petsService } from '@/services/pets.service';
import type { Pet } from '@/types/pet';

/** Detalle de una mascota: sus datos, vacunas, citas y medicamentos. */
export function PetDetail({ pet }: { pet: Pet }) {
  const age = ageInYears(pet.birthDate);
  const photo = pet.photos?.[0]?.url;
  const [latestWeight, setLatestWeight] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    petsService.getLatestWeight(pet.id).then((weight) => {
      if (!cancelled) setLatestWeight(weight);
    });
    return () => {
      cancelled = true;
    };
  }, [pet.id]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/feed"
          className="inline-block text-sm text-navy-500 hover:text-navy-900 dark:text-navy-100 dark:hover:text-cream-100"
        >
          ← Volver al feed
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/pets/${pet.id}/album`}
            className="rounded-full border border-navy-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50 dark:border-cream-100 dark:text-cream-100 dark:hover:bg-navy-700"
          >
            Álbum de fotos
          </Link>
          <Link
            href={`/pets/${pet.id}/weight`}
            className="rounded-full border border-navy-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50 dark:border-cream-100 dark:text-cream-100 dark:hover:bg-navy-700"
          >
            Peso
          </Link>
          <Link
            href={`/pets/${pet.id}/edit`}
            className="rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-300 dark:bg-cream-100"
          >
            Editar mascota
          </Link>
        </div>
      </div>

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
                <dt className="text-xs text-navy-500">Peso actual</dt>
                <dd className="text-navy-900">{latestWeight !== null ? `${latestWeight} kg` : '—'}</dd>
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
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <VaccineList petId={pet.id} />
        <AppointmentList petId={pet.id} />
      </div>

      <PetMedicationList petId={pet.id} />
    </div>
  );
}