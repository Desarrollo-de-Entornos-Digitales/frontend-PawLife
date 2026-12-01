import { api } from '@/lib/api';
import type { PageParams, Paginated } from '@/types/api';
import type {
    CreateMedicationInput,
    Medication,
    MedicationCatalogItem,
    MedicationStatus,
} from '@/types/medication';

/** Corta la lista completa en páginas. */
function paginate(all: Medication[], { page = 1, limit = 9 }: PageParams): Paginated<Medication> {
    const total = all.length;
    return {
    items: all.slice((page - 1) * limit, page * limit),
    meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
}

export const medicationsService = {
  /** GET /pet-medications/pet/:petId. El backend devuelve un arreglo sin paginar. */
    listByPet: async (
    petId: number,
    params: PageParams & { status?: MedicationStatus },
    ): Promise<Paginated<Medication>> => {
    const all = await api.get<Medication[]>(`/pet-medications/pet/${petId}`, {
        query: { status: params.status },
    });
    return paginate(all, params);
    },

  /** POST /pet-medications. El petId va en el cuerpo. */
    create: (input: CreateMedicationInput) => api.post<Medication>('/pet-medications', input),

  /** PATCH /pet-medications/:id. "Suspender" = pasar a discontinued. */
    suspend: (id: number) =>
    api.patch<Medication>(`/pet-medications/${id}`, { status: 'discontinued' }),

  /** GET /medications: catálogo para la lista desplegable. */
    catalog: () => api.get<MedicationCatalogItem[]>('/medications'),
};