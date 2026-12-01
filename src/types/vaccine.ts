/**
 * Tipos de vacunas (feature de Jisell).
 * Reflejan la entidad `vaccines` del backend. Stub de contrato: Jisell
 * ajusta el service y los componentes sobre esta forma.
 */

export interface Vaccine {
  id: number;
  name: string;
  applicationDate: string; // fecha ISO
  nextDoseDate: string | null; // fecha ISO o null
  petId: number;
  appointmentId: number | null;
  createdAt: string;
}

/**
 * Cuerpo de POST /vaccines. El backend valida que la próxima dosis no sea
 * anterior a la aplicación; el formulario lo valida antes y la exige posterior.
 */
export interface CreateVaccineInput {
  name: string;
  petId: number;
  applicationDate: string; // 'AAAA-MM-DD'
  nextDoseDate?: string; // 'AAAA-MM-DD'
  appointmentId?: number;
}
