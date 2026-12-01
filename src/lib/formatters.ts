import { parseDay } from '@/lib/day';
import type { PetSex, PetSpecies } from '@/types/pet';

/** Utilidades de formato. Las fechas del backend llegan como texto ISO. */

const LOCALE = 'es-CO';

export const SPECIES_LABEL: Record<PetSpecies, string> = {
    dog: 'Perro',
    cat: 'Gato',
    bird: 'Ave',
    rabbit: 'Conejo',
    other: 'Otro',
};

export const SEX_LABEL: Record<PetSex, string> = {
    male: 'Macho',
    female: 'Hembra',
};

/** '2026-05-14' → '14 may 2026'. Devuelve '—' si no hay fecha. */
export function formatDate(iso: string | null | undefined): string {
    if (!iso) return '—';
    // Las fechas sin hora se arman en local: en Colombia, medianoche UTC es el día anterior.
    const date = /^\d{4}-\d{2}-\d{2}(T00:00:00(\.000)?Z)?$/.test(iso) ? parseDay(iso) : new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Igual que formatDate pero con la hora (para las citas). */
export function formatDateTime(iso: string | null | undefined): string {
    if (!iso) return '—';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleString(LOCALE, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    });
}

/** Años cumplidos a partir de la fecha de nacimiento. */
export function ageInYears(birthDate: string | null): number | null {
    if (!birthDate) return null;
    const born = new Date(birthDate);
    if (Number.isNaN(born.getTime())) return null;
    const diff = Date.now() - born.getTime();
    if (diff < 0) return null;
    return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
}
