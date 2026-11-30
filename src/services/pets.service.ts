
import { api } from '@/lib/api';
import type { Paginated, PageParams, PageMeta } from '@/types/api';
import type { Pet, PetFilters } from '@/types/pet';

export const petsService = {
  /**
   * GET /pets.
   * Compatible con la respuesta actual (arreglo) y la futura (paginada).
   */
  list: async (params: PetFilters & PageParams): Promise<Paginated<Pet>> => {
    const result = await api.get<Pet[] | Paginated<Pet>>('/pets', {
      query: {
        name: params.name,
        species: params.species,
        sex: params.sex,
        ownerId: params.ownerId,
        page: params.page,
        limit: params.limit,
      },
    });

    // Si el backend ya devuelve paginación, usamos su respuesta.
    if (!Array.isArray(result)) {
      return result;
    }

    // Adaptación temporal mientras GET /pets devuelve un arreglo.
    const meta: PageMeta = {
      page: params.page ?? 1,
      limit: params.limit ?? result.length,
      total: result.length,
      totalPages: result.length > 0 ? 1 : 0,
    };

    return {
      items: result,
      meta,
    };
  },

  /** GET /pets/:id */
  getById: (id: number) => api.get<Pet>(`/pets/${id}`),
};
