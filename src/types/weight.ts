/**
 * Registros de peso. Reflejan la entidad `weight_records` del backend.
 *
 * El backend solo guarda el peso en kg y la fecha de la medición: no hay
 * nota, ni rango ideal, ni edición ni borrado (solo consultar y crear).
 */
export interface WeightRecord {
  id: number;
  weightKg: number;
  measurementDate: string; // 'AAAA-MM-DD'
  petId: number;
  appointmentId: number | null;
}

/** Cuerpo de POST /weight-records. La fecha no puede estar en el futuro. */
export interface CreateWeightInput {
  petId: number;
  weightKg: number;
  measurementDate: string; // 'AAAA-MM-DD'
}
