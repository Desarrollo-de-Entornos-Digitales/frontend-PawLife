export type MedicationStatus = 'active' | 'completed' | 'discontinued';

export interface Medication {
    id: number;
    name: string;
    dose: string;
    schedule: string;
  startDate: string; // AAAA-MM-DD
    endDate: string | null;
    status: MedicationStatus;
    petId: number;
    medicationCatalogId: number;
    appointmentId: number | null;
}

/** Lo que se envía a POST /pet-medications. */
export interface CreateMedicationInput {
    petId: number;
    medicationCatalogId: number;
    dose: string;
    schedule: string;
    startDate?: string;
    endDate?: string;
    status?: MedicationStatus;
}

/** Una fila del catálogo (GET /medications). */
export interface MedicationCatalogItem {
    id: number;
    name: string;
    activeIngredient: string | null;
    concentration: string | null;
    presentation: string | null;
}