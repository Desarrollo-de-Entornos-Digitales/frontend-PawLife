import { Icon, type IconName } from '@/components/agenda/icons';
import { badge, rowBox } from '@/components/agenda/styles';
import { formatDay } from '@/lib/day';
import type { Vaccine } from '@/types/vaccine';
import { STATUS_LABEL, type VaccineStatus } from './vaccine-display';

const ICON: Record<VaccineStatus, IconName> = {
  applied: 'check',
  upcoming: 'clock',
  overdue: 'alert',
  pending: 'calendar',
};

const ICON_TONE: Record<VaccineStatus, string> = {
  applied: 'bg-green-100 text-green-600',
  upcoming: 'bg-gold-100 text-gold-600',
  overdue: 'bg-red-100 text-red-600',
  pending: 'bg-navy-50 text-navy-500',
};

const BADGE: Record<VaccineStatus, string> = {
  applied: badge.success,
  upcoming: badge.warning,
  overdue: badge.danger,
  pending: badge.neutral,
};

/**
 * Fila de una vacuna: ícono de estado a la izquierda, nombre y fecha de
 * aplicación en el centro, y a la derecha la próxima dosis con su insignia.
 * Solo recibe props; el estado ya viene calculado.
 */
export function VaccineRow({ vaccine, status }: { vaccine: Vaccine; status: VaccineStatus }) {
  return (
    <li className={`${rowBox} flex flex-col gap-3 md:flex-row md:items-center md:gap-4`}>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <span
          aria-hidden="true"
          className={`flex size-11 shrink-0 items-center justify-center rounded-full ${ICON_TONE[status]}`}
        >
          <Icon name={ICON[status]} />
        </span>
        <div className="flex min-w-0 flex-col">
          <h3 className="truncate text-base font-medium leading-6">{vaccine.name}</h3>
          <p className="text-sm leading-[22px] text-navy-500">
            {status === 'pending' ? 'Programada para el' : 'Aplicada el'} {formatDay(vaccine.applicationDate)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 md:justify-end">
        <div className="flex flex-col md:text-right">
          <span className="text-xs leading-[18px] text-navy-500">
            {status === 'overdue' ? 'Venció el' : 'Próxima dosis'}
          </span>
          <span className="text-sm font-medium leading-[22px]">
            {vaccine.nextDoseDate ? formatDay(vaccine.nextDoseDate) : 'Sin programar'}
          </span>
        </div>
        <span className={`${badge.base} ${BADGE[status]}`}>{STATUS_LABEL[status]}</span>
      </div>
    </li>
  );
}
