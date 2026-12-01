import { badge } from '@/components/agenda/styles';
import type { AppointmentStatus } from '@/types/appointment';
import { STATUS } from './appointment-display';

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { label, tone } = STATUS[status];

  return <span className={`${badge.base} ${badge[tone]}`}>{label}</span>;
}
