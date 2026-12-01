import { api } from '@/lib/api';
import { withMediaUrl } from '@/lib/media';
import type { Paginated, PageParams } from '@/types/api';
import type { User } from '@/types/auth';
import type { CreatePetInput, Pet, PetFilters, UpdatePetInput } from '@/types/pet';

const petListeners = new Set<() => void>();

export function subscribePetsChanged(listener: () => void): () => void {
  petListeners.add(listener);
  return () => {
    petListeners.delete(listener);
  };
}

function notifyPetsChanged(): void {
  petListeners.forEach((listener) => listener());
}

/**
 * Deja las fotos listas para mostrarse: con la URL completa y la más reciente
 * de primera, porque la interfaz usa photos[0] como foto principal.
 */
function withPhotos(pet: Pet): Pet {
  const photos = [...(pet.photos ?? [])].sort((a, b) => b.id - a.id).map(withMediaUrl);
  return { ...pet, photos };
}

/** Corta la lista completa en páginas. Sin `page` la devuelve entera. */
function paginate(all: Pet[], { page, limit = 9 }: PageParams): Paginated<Pet> {
  const total = all.length;
  const size = page === undefined ? Math.max(total, 1) : limit;
  const current = page ?? 1;
  return {
    items: all.slice((current - 1) * size, current * size),
    meta: { page: current, limit: size, total, totalPages: Math.max(1, Math.ceil(total / size)) },
  };
}

/** Llamadas de mascotas. Todas van autenticadas: api.ts adjunta el JWT. */
export const petsService = {
  /**
   * GET /pets con filtros y paginación.
   *
   * El backend publicado todavía no pagina: devuelve la lista completa.
   * En ese caso paginamos aquí; cuando responda { items, meta } se usa tal cual.
   * Tampoco filtra por dueño según el JWT, así que hay que mandar `ownerId`.
   */
  list: async (params: PetFilters & PageParams): Promise<Paginated<Pet>> => {
    const result = await api.get<Paginated<Pet> | Pet[]>('/pets', {
      query: {
        name: params.name,
        species: params.species,
        sex: params.sex,
        ownerId: params.ownerId,
        page: params.page,
        limit: params.limit,
      },
    });
    return Array.isArray(result)
      ? paginate(result.map(withPhotos), params)
      : { ...result, items: result.items.map(withPhotos) };
  },

  /** GET /pets/:id */
  getById: async (id: number) => withPhotos(await api.get<Pet>(`/pets/${id}`)),

  /**
   * POST /pets
   *
   * Va como multipart/form-data porque el controlador del backend declara
   * `@ApiConsumes('multipart/form-data')` y usa el interceptor de fotos.
   * Los campos vacíos no se envían: el DTO los marca como opcionales y
   * mandarlos en blanco haría fallar la validación de fecha o de enum.
   */
  create: async (input: CreatePetInput) => {
    const form = new FormData();
    form.append('name', input.name);
    form.append('species', input.species);
    form.append('ownerId', String(input.ownerId));
    if (input.breed) form.append('breed', input.breed);
    if (input.sex) form.append('sex', input.sex);
    if (input.birthDate) form.append('birthDate', input.birthDate);
    const created = withPhotos(await api.post<Pet>('/pets', form));
    notifyPetsChanged();
    return created;
  },

  /** PATCH /pets/:id */
  update: async (id: number, input: UpdatePetInput) => {
    const form = new FormData();
    if (input.name !== undefined) form.append('name', input.name);
    if (input.species !== undefined) form.append('species', input.species);
    if (input.ownerId !== undefined) form.append('ownerId', String(input.ownerId));
    if (input.breed) form.append('breed', input.breed);
    if (input.sex) form.append('sex', input.sex);
    if (input.birthDate) form.append('birthDate', input.birthDate);
    if (input.active !== undefined) form.append('active', String(input.active));
    if (input.photo) form.append('photos', input.photo);
    const updated = withPhotos(await api.patch<Pet>(`/pets/${id}`, form));
    notifyPetsChanged();
    return updated;
  },

  /** DELETE /pets/:id */
  delete: async (id: number) => {
    await api.delete<void>(`/pets/${id}`);
    notifyPetsChanged();
  },

  /** GET /weight-records/pet/:petId — devuelve el peso más reciente si existe. */
  getLatestWeight: async (petId: number): Promise<number | null> => {
    try {
      const res = await api.get<{ weightKg: number | string; measurementDate?: string; id?: number }[]>(
        `/weight-records/pet/${petId}`,
      );
      if (!Array.isArray(res) || res.length === 0) return null;
      // El backend ordena del más nuevo al más viejo; se busca por fecha para
      // no depender de ese orden.
      const latest = res.reduce((best, item) => {
        const newer = (item.measurementDate ?? '').localeCompare(best.measurementDate ?? '');
        return newer > 0 || (newer === 0 && (item.id ?? 0) > (best.id ?? 0)) ? item : best;
      });
      const numeric = Number(latest?.weightKg);
      return Number.isFinite(numeric) ? numeric : null;
    } catch {
      return null;
    }
  },

  /** POST /weight-records — registra una nueva medición de peso para la mascota. */
  recordWeight: (petId: number, weightKg: number) =>
    api.post('/weight-records', {
      petId,
      weightKg,
      measurementDate: new Date().toISOString().slice(0, 10),
    }),

  /** GET /users — lista dueños disponibles para que un veterinario asigne mascota. */
  listOwners: async (): Promise<User[]> => {
    const users = await api.get<User[]>('/users');
    return Array.isArray(users)
      ? users.filter((u) => u.role?.name === 'owner')
      : [];
  },
};
