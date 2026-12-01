import { api } from '@/lib/api';
import type { CreateWeightInput, WeightRecord } from '@/types/weight';

/** El backend a veces entrega el peso como texto ('12.50'): se normaliza aquí, una sola vez. */
function normalize(record: WeightRecord): WeightRecord {
  return {
    ...record,
    weightKg: Number(record.weightKg),
    measurementDate: record.measurementDate.slice(0, 10),
  };
}

/** Peso de las mascotas. Solo hay consultar y crear: el backend no edita ni borra. */
export const weightService = {
  /** GET /weight-records/pet/:petId */
  listByPet: async (petId: number): Promise<WeightRecord[]> => {
    const records = await api.get<WeightRecord[]>(`/weight-records/pet/${petId}`);
    return records.map(normalize);
  },

  /** POST /weight-records */
  create: async (input: CreateWeightInput): Promise<WeightRecord> =>
    normalize(await api.post<WeightRecord>('/weight-records', input)),
};
