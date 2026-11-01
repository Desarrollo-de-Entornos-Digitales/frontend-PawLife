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
