'use client';
 
import { Alert, Card, CardBody, CardHeader, Skeleton } from '@/components/ui';
import { useVaccines } from '@/hooks/useVaccines';
import { VaccineItem } from './VaccineItem';
 
/** Vacunas de una mascota. Se monta en el detalle: <VaccineList petId={id} /> */
export function VaccineList({ petId }: { petId: number }) {
  const { vaccines, loading, error } = useVaccines(petId);
 
  return (
    <Card>
      <CardHeader title="Vacunas" subtitle={`${vaccines.length} registradas`} />
      <CardBody>
        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}
 
        {!loading && error && <Alert tone="error">{error}</Alert>}
 
        {!loading && !error && vaccines.length === 0 && (
          <p className="text-sm text-navy-500">Esta mascota no tiene vacunas registradas.</p>
        )}
 
        {!loading && !error && vaccines.length > 0 && (
          <ul>
            {vaccines.map((vaccine) => (
              <VaccineItem key={vaccine.id} vaccine={vaccine} />
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}
