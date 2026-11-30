import { api } from '@/lib/api';
import type {
  Appointment,
  AppointmentFilters,
  AppointmentWithRelations,
  CreateAppointmentInput,
  UpdateAppointmentInput,
} from '@/types/appointment';

/**
 * Llamadas de citas. Este archivo solo conoce URLs y verbos:
 * el token, el envelope y los errores los resuelve api.ts.
 */
export const appointmentsService = {
  /** GET /appointments (200 OK). Sin filtros devuelve todas. */
  list: (filters: AppointmentFilters = {}) =>
    api.get<AppointmentWithRelations[]>('/appointments', { query: { ...filters } }),

  /** Citas de una mascota (lo usa el detalle de mascota). */
  listByPet: (petId: number) => api.get<Appointment[]>('/appointments', { query: { petId } }),

  /**
   * POST /appointments (201 Created).
   * 409 Conflict (ConflictException) si el horario ya está ocupado.
   * 404 Not Found (NotFoundException) si la mascota o el veterinario no existen.
   */
  create: (input: CreateAppointmentInput) => api.post<Appointment>('/appointments', input),

  /** PATCH /appointments/:id (200 OK). */
  update: (id: number, input: UpdateAppointmentInput) =>
    api.patch<Appointment>(`/appointments/${id}`, input),

  /**
   * Cancelar no borra: cambia el estado, para que siga en el historial.
   * DELETE /appointments/:id sí la eliminaría para siempre.
   */
  cancel: (id: number) =>
    api.patch<Appointment>(`/appointments/${id}`, { status: 'cancelled' }),
};
