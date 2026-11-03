import { api } from '@/lib/api';
import type { Paginated, PageParams } from '@/types/api';
import type { Pet, PetFilters } from '@/types/pet';

/** Llamadas de mascotas. Todas van autenticadas: api.ts adjunta el JWT. */
export const petsService = {
  /**
   * GET /pets con filtros y paginación.
   * El backend devuelve { items, meta } dentro de `data`
   * y ya filtra por dueño según el JWT cuando el rol es `owner`.
   */
  list: (params: PetFilters & PageParams) =>
    api.get<Paginated<Pet>>('/pets', {
      query: {
        name: params.name,
        species: params.species,
        sex: params.sex,
        ownerId: params.ownerId,
        page: params.page,
        limit: params.limit,
      },
    }),

  /** GET /pets/:id */
  getById: (id: number) => api.get<Pet>(`/pets/${id}`),
};
