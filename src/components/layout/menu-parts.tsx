/** Piezas que comparten el menú de usuario y el cajón móvil. */

/** Nombre del rol tal como se muestra en pantalla. */
export function roleLabel(role: string | undefined): string {
  if (role === 'veterinarian') return 'Veterinario';
  if (role === 'owner') return 'Dueño';
  if (role === 'admin') return 'Administrador';
  return role ?? '';
}

/** «Luisa Hoyos» → «LH». */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

const SVG = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export function MoonIcon() {
  return (
    <svg {...SVG}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

export function LogoutIcon() {
  return (
    <svg {...SVG}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  );
}
