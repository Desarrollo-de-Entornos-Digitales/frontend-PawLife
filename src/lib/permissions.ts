import { readTokenPayload } from './session';


/**
 * Permisos del usuario, leídos del JWT.
 * El backend firma `permissions` como un arreglo de nombres
 * (p. ej. ['READ_PET', 'CREATE_PET']). La verificación real la hace
 * el backend con sus guards; esto solo sirve para mostrar u ocultar UI.
 */
export function getPermissions(): string[] {
    return readTokenPayload()?.permissions ?? [];
}

/** ¿El usuario tiene este permiso? */
export function hasPermission(name: string): boolean {
    return getPermissions().includes(name);
}

/** Nombre del rol del usuario (`veterinarian` u `owner`). */
export function getRole(): string | null {
    return readTokenPayload()?.role ?? null;
}

/** ¿Es veterinario? Útil para mostrar acciones de creación/edición. */
export function isVeterinarian(): boolean {
    return getRole() === 'veterinarian';
}
