import { api } from '@/lib/api';
import type { Veterinarian } from '@/types/veterinarian';

export const veterinariansService = {
  /** GET /veterinarians (200 OK). 403 Forbidden (ForbiddenException) sin READ_VETERINARIAN. */
  list: () => api.get<Veterinarian[]>('/veterinarians'),
};
