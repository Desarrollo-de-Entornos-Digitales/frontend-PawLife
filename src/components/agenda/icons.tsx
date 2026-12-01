/** Íconos del Figma como SVG: toman el color del texto que los rodea. */

const PATHS = {
  close: { box: 22, d: 'M6.5 6.5l9 9M15.5 6.5l-9 9' },
  alert: { box: 22, d: 'M20 11a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM11 6.6v5M11 15h.01' },
  calendar: { box: 20, d: 'M5 4.5h10a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2ZM3 8.5h14M7 3v3M13 3v3' },
  chevronDown: { box: 20, d: 'm5 8 5 5 5-5' },
  clock: { box: 20, d: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM10 6v4l3 2' },
  chevronLeft: { box: 18, d: 'M11 4.5 6.5 9l4.5 4.5' },
  chevronRight: { box: 18, d: 'M7 4.5 11.5 9 7 13.5' },
  check: { box: 22, d: 'M20 11a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM7.2 11.2l2.6 2.6 5-5.2' },
  tick: { box: 14, d: 'M3 7.2 5.8 10 11 4.5' },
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
