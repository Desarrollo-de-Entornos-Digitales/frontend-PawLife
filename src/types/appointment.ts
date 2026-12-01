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

/** Cita tal como llega de GET /appointments, con la mascota y el veterinario. */
export interface AppointmentWithRelations extends Appointment {
  pet?: { id: number; name: string };
  vet?: { userId: number; specialty?: string | null; user?: { name: string } };
}

/** Filtros que acepta GET /appointments. */
export interface AppointmentFilters {
  petId?: number;
  vetId?: number;
  status?: AppointmentStatus;
  from?: string;
  to?: string;
}

/** Cuerpo de POST /appointments. `vetId` es el id de usuario del veterinario. */
export interface CreateAppointmentInput {
  petId: number;
  vetId: number;
  appointmentDate: string;
  reason: string;
}

/** Cuerpo de PATCH /appointments/:id: solo lo que cambia. */
export type UpdateAppointmentInput = Partial<
  CreateAppointmentInput & {
    status: AppointmentStatus;
    diagnosis: string;
    instructions: string;
  }
>;
