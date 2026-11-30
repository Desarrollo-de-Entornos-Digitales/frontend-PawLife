import { api } from '@/lib/api';
import type { ReminderFilters, ReminderWithPet } from '@/types/reminder';

/**
 * Llamadas de recordatorios. Solo conoce URLs y verbos:
 * el token, el envelope y los errores los resuelve api.ts.
 */
export const remindersService = {
  /** GET /reminders (200 OK), ordenados del más antiguo al más lejano. */
  list: (filters: ReminderFilters = {}) =>
    api.get<ReminderWithPet[]>('/reminders', { query: { ...filters } }),
};
