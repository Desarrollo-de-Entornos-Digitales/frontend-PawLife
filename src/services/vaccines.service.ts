import { api } from '@/lib/api';
import type { CreateVaccineInput, Vaccine } from '@/types/vaccine';

/**
 * Vacunas.
 *
 * El backend solo guarda nombre, mascota, fecha de aplicación, próxima dosis y
 * la cita asociada. No hay lote ni veterinario propios: por eso el formulario
 * no los pide (no se inventan datos que el backend no puede guardar).
 */
export const vaccinesService = {
  /** GET /vaccines?petId=… */
  listByPet: (petId: number) => api.get<Vaccine[]>('/vaccines', { query: { petId } }),

  /** POST /vaccines. Solo el veterinario tiene el permiso CREATE_VACCINE. */
  create: (input: CreateVaccineInput) => api.post<Vaccine>('/vaccines', input),
};
