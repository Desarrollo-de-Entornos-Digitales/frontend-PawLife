import type { User } from '@/types/auth';

export interface NavLink {
  label: string;
  href: string;
  /** Permiso que el backend exige para leer lo que hay detrás del enlace. */
  permission: string;
  /** No navega: abre el menú para elegir especie y mascota. */
  menu?: 'medications';
}

/** Los enlaces del Figma. La navbar de escritorio y el cajón móvil comparten esta lista. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Mis mascotas', href: '/feed', permission: 'READ_PET' },
  { label: 'Citas', href: '/appointments', permission: 'READ_APPOINTMENT' },
  { label: 'Vacunas', href: '/vaccines', permission: 'READ_VACCINE' },
  { label: 'Medicamentos', href: '/medications', permission: 'READ_PET_MEDICATION', menu: 'medications' },
  { label: 'Recordatorios', href: '/reminders', permission: 'READ_REMINDER' },
];

/**
 * Enlaces que le corresponden a esta persona, según los permisos de su rol.
 * Es experiencia de usuario, no seguridad: el backend vuelve a validar. Si el
 * rol no trae lista de permisos no se esconde nada, para no dejar la barra vacía.
 */
export function linksFor(user: User): readonly NavLink[] {
  const granted = user.role?.permissions?.map((permission) => permission.name) ?? [];
  if (granted.length === 0) return NAV_LINKS;
  return NAV_LINKS.filter((link) => granted.includes(link.permission));
}

/**
 * ¿Es este el enlace de la pantalla actual? Las pantallas por mascota
 * (/pets/3/vaccines, /pets/3/medications) cuentan como su sección; el resto
 * de /pets/…, como «Mis mascotas».
 */
export function isLinkActive(pathname: string, href: string): boolean {
  const onVaccines = /\/vaccines(\/|$)/.test(pathname);
  const onMedications = /\/medications(\/|$)/.test(pathname);

  if (href === '/vaccines') return onVaccines;
  if (href === '/medications') return onMedications;
  if (href === '/feed') {
    return (pathname.startsWith('/feed') || pathname.startsWith('/pets')) && !onVaccines && !onMedications;
  }
  return pathname.startsWith(href);
}
