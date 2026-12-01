import { badge } from '@/components/agenda/styles';
import { DetailRow } from '@/components/pets/DetailSection';
import { formatDayLong } from '@/lib/day';
import type { Vaccine } from '@/types/vaccine';
import { vaccineStatus, type VaccineStatus } from './vaccine-display';

// En el resumen del detalle el Figma habla de «Completada» y «Programada».
const SUMMARY: Record<VaccineStatus, { label: string; tone: string }> = {
  applied: { label: 'Completada', tone: badge.success },
  upcoming: { label: 'Próxima', tone: badge.warning },
  overdue: { label: 'Vencida', tone: badge.danger },
  pending: { label: 'Programada', tone: badge.warning },
};

/** Una vacuna en el detalle de la mascota. */
export function VaccineItem({ vaccine }: { vaccine: Vaccine }) {
  const { label, tone } = SUMMARY[vaccineStatus(vaccine)];

  return (
    <DetailRow
      title={vaccine.name}
      subtitle={formatDayLong(vaccine.applicationDate)}
      badge={<span className={`${badge.base} ${tone}`}>{label}</span>}
    />
  );
}
