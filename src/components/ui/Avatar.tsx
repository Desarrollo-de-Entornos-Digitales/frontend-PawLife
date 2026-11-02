import type { AvatarProps } from '@/components/types';

/** Avatar: muestra la foto si hay, y si no las iniciales del nombre. */
const SIZES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'h-7 w-7 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
};

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const base = `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gold-100 font-medium text-navy-900 ${SIZES[size]}`;

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={name} className={`${base} object-cover`} />
    );
  }

  return (
    <span className={base} aria-label={name} role="img">
      {initials(name)}
    </span>
  );
}