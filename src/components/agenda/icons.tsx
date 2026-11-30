/** Íconos del Figma como SVG: toman el color del texto que los rodea. */

const PATHS = {
  chevronLeft: { box: 18, d: 'M11 4.5 6.5 9l4.5 4.5' },
  chevronRight: { box: 18, d: 'M7 4.5 11.5 9 7 13.5' },
  check: { box: 22, d: 'M20 11a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM7.2 11.2l2.6 2.6 5-5.2' },
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size, className }: { name: IconName; size?: number; className?: string }) {
  const { box, d } = PATHS[name];

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${box} ${box}`}
      width={size ?? box}
      height={size ?? box}
      className={`shrink-0 ${className ?? ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
