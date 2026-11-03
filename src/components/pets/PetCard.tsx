import Link from 'next/link';
import { Avatar, Badge, Card, CardBody } from '@/components/ui';
import type { Pet } from '@/types/pet';

const SPECIES_LABEL: Record<Pet['species'], string> = {
  dog: 'Perro',
  cat: 'Gato',
  bird: 'Ave',
  rabbit: 'Conejo',
  other: 'Otro',
};

/** Tarjeta de una mascota en el feed. Enlaza al detalle. */
export function PetCard({ pet }: { pet: Pet }) {
  const photo = pet.photos?.[0]?.url;

  return (
    <Link href={`/pets/${pet.id}`} className="block transition-transform hover:-translate-y-0.5">
      <Card className="h-full">
        <CardBody>
          <div className="flex items-center gap-3">
            <Avatar name={pet.name} src={photo} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-navy-900">{pet.name}</p>
              <p className="truncate text-xs text-navy-500">{pet.breed ?? 'Sin raza registrada'}</p>
              <div className="mt-1.5">
                <Badge tone="neutral">{SPECIES_LABEL[pet.species]}</Badge>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}
