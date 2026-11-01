/**
 * Tipos de citas (feature de Luisa).
 * Reflejan la entidad `appointments` del backend.
 */

export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'completed'
  | 'cancelled';

export interface Appointment {
  id: number;
  appointmentDate: string; // fecha y hora ISO (timestamptz)
  reason: string;
  status: AppointmentStatus;
  diagnosis: string | null;
  instructions: string | null;
  petId: number;
  vetId: number;
  createdAt: string;
  updatedAt: string;
}
