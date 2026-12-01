import { api } from '@/lib/api';
import type {
  CreateReminderInput,
  Reminder,
  ReminderFilters,
  ReminderWithPet,
  UpdateReminderInput,
} from '@/types/reminder';

/**
 * Llamadas de recordatorios. Solo conoce URLs y verbos:
 * el token, el envelope y los errores los resuelve api.ts.
 */
export const remindersService = {
  /** GET /reminders (200 OK), ordenados del más antiguo al más lejano. */
  list: (filters: ReminderFilters = {}) =>
    api.get<ReminderWithPet[]>('/reminders', { query: { ...filters } }),

  /**
   * POST /reminders (201 Created).
   * 400 Bad Request (BadRequestException) si falta un dato o no es válido.
   * 404 Not Found (NotFoundException) si la mascota no existe.
   */
  create: (input: CreateReminderInput) => api.post<Reminder>('/reminders', input),

  /** PATCH /reminders/:id (200 OK). También sirve para marcarlo como completado. */
  update: (id: number, input: UpdateReminderInput) =>
    api.patch<Reminder>(`/reminders/${id}`, input),

  /** DELETE /reminders/:id (200 OK). Lo borra para siempre. */
  remove: (id: number) => api.delete<void>(`/reminders/${id}`),
};
