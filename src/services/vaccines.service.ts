
import { api } from '@/lib/api';
import type { Vaccine } from '@/types/vaccine';

export interface CreateVaccineInput {
  name: string;
  petId: number;
  applicationDate: string;
  nextDoseDate?: string;
  appointmentId?: number;
}

export const vaccinesService = {
  listByPet: (petId: number) =>
    api.get<Vaccine[]>('/vaccines', { query: { petId } }),

  create: (input: CreateVaccineInput) =>
    api.post<Vaccine>('/vaccines', input),
};
