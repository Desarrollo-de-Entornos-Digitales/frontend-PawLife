/**
 * Tipos de recordatorios (feature de Luisa).
 * Reflejan la entidad `reminders` del backend.
 */

export type ReminderType = 'vaccine' | 'medication' | 'checkup' | 'deworming' | 'other';

export interface Reminder {
  id: number;
  title: string;
  description: string | null;
  remindAt: string; // fecha y hora ISO (timestamptz)
  type: ReminderType;
  completed: boolean;
  notified: boolean;
  petId: number;
  createdByUserId: number;
  createdAt: string;
}

/** Recordatorio tal como llega de GET /reminders, con la mascota. */
export interface ReminderWithPet extends Reminder {
  pet?: { id: number; name: string };
}

/** Filtros que acepta GET /reminders. */
export interface ReminderFilters {
  petId?: number;
  createdByUserId?: number;
  completed?: boolean;
  type?: ReminderType;
  from?: string;
  to?: string;
}
