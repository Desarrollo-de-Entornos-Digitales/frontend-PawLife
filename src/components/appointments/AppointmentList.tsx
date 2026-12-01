'use client';

import Link from 'next/link';
import { DetailSection, sectionAction } from '@/components/pets/DetailSection';
import { useAppointments } from '@/hooks/useAppointments';
import { hasPermission } from '@/lib/permissions';
import { AppointmentItem } from './AppointmentItem';

/** Citas de una mascota. Se monta en el detalle: <AppointmentList petId={id} /> */
export function AppointmentList({ petId }: { petId: number }) {
  const { appointments, loading, error } = useAppointments(petId);
  const canCreate = hasPermission('CREATE_APPOINTMENT');

  // Las tres más recientes; el listado completo está en «Citas».
  const latest = [...appointments]
    .sort((a, b) => b.appointmentDate.localeCompare(a.appointmentDate))
    .slice(0, 3);

  return (
    <DetailSection
      title="Citas"
      action={
        <Link href="/appointments" className={sectionAction}>
          {canCreate ? '+ Agregar' : 'Ver todas'}
        </Link>
      }
      loading={loading}
      error={error}
      empty={appointments.length === 0 && 'Esta mascota no tiene citas registradas.'}
    >
      {latest.map((appointment) => (
        <AppointmentItem key={appointment.id} appointment={appointment} />
      ))}
    </DetailSection>
  );
}
