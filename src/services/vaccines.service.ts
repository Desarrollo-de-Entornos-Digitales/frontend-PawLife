import { api } from '@/lib/api';
import type { Vaccine } from '@/types/vaccine';

/**
 * Vacunas de una mascota.
 * Confirmen el nombre exacto del parámetro con la colección Postman
 * del backend (aquí se asume `petId`).
 */
export const vaccinesService = {
  listByPet: (petId: number) => api.get<Vaccine[]>('/vaccines', { query: { petId } }),
};