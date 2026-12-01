/**
 * Qué datos le corresponden a cada rol en citas y recordatorios.
 *
 * Esto es experiencia de usuario, no seguridad: el backend todavía no filtra
 * por dueño en /appointments ni en /reminders.
 */
import { petsService } from '@/services/pets.service';
import type { User } from '@/types/auth';
import type { Pet } from '@/types/pet';

/** Las mascotas sobre las que esta persona puede agendar o crear. */
export async function listMyPets(user: User): Promise<Pet[]> {
  const result: unknown = await petsService.list({
    ownerId: user.role.name === 'owner' ? user.id : undefined,
    limit: 100,
  });

  // El backend puede responder una lista simple o { items, meta }.
  if (Array.isArray(result)) return result as Pet[];
  return (result as { items?: Pet[] }).items ?? [];
}
