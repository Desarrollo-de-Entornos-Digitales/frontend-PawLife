'use client';

import { Alert, Card, CardBody, CardHeader, Skeleton } from '@/components/ui';
import { useAppointments } from '@/hooks/useAppointments';
import { AppointmentItem } from './AppointmentItem';

/** Citas de una mascota. Se monta en el detalle: <AppointmentList petId={id} /> */
export function AppointmentList({ petId }: { petId: number }) {
  const { appointments, loading, error } = useAppointments(petId);

  return (
    <Card>
      <CardHeader title="Citas" subtitle={`${appointments.length} registradas`} />
      <CardBody>
        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}

        {!loading && error && <Alert tone="error">{error}</Alert>}

        {!loading && !error && appointments.length === 0 && (
          <p className="text-sm text-navy-500">Esta mascota no tiene citas registradas.</p>
        )}

        {!loading && !error && appointments.length > 0 && (
          <ul>
            {appointments.map((appointment) => (
              <AppointmentItem key={appointment.id} appointment={appointment} />
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}
