/** Veterinario tal como lo devuelve GET /veterinarians. */
export interface Veterinarian {
  /** Id de usuario: es el `vetId` que piden las citas. */
  userId: number;
  specialty: string | null;
  licenseNumber: string;
  user?: { id: number; name: string };
}
