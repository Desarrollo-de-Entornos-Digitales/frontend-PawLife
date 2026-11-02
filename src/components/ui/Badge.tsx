import type { BadgeProps } from '@/components/types';

/** Etiqueta pequeña de estado. El color lo define `tone`. */
const TONES: Record<NonNullable<BadgeProps['tone']>, string> = {
  neutral: 'bg-navy-50 text-navy-700',
  success: 'bg-green-100 text-green-600',
  warning: 'bg-gold-100 text-gold-600',
  danger: 'bg-red-100 text-red-600',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}