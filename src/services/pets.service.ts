import { api } from '@/lib/api';
import type { Paginated, PageParams } from '@/types/api';
import type { CreatePetInput, Pet, PetFilters } from '@/types/pet';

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

  /**
   * POST /pets
   *
   * Va como multipart/form-data porque el controlador del backend declara
   * `@ApiConsumes('multipart/form-data')` y usa el interceptor de fotos.
   * Los campos vacíos no se envían: el DTO los marca como opcionales y
   * mandarlos en blanco haría fallar la validación de fecha o de enum.
   */
  create: (input: CreatePetInput) => {
    const form = new FormData();
    form.append('name', input.name);
    form.append('species', input.species);
    form.append('ownerId', String(input.ownerId));
    if (input.breed) form.append('breed', input.breed);
    if (input.sex) form.append('sex', input.sex);
    if (input.birthDate) form.append('birthDate', input.birthDate);
    return api.post<Pet>('/pets', form);
  },
};
