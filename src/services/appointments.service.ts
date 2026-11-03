import { api } from '@/lib/api';
import type { Appointment } from '@/types/appointment';

/**
 * Citas de una mascota.
 * Confirmen el nombre exacto del parámetro con la colección Postman
 * del backend (aquí se asume `petId`).
 */
export const appointmentsService = {
  listByPet: (petId: number) => api.get<Appointment[]>('/appointments', { query: { petId } }),
};
