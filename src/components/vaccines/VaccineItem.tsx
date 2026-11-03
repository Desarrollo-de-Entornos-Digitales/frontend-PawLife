import { Badge } from '@/components/ui';
import { formatDate } from '@/lib/formatters';
import type { Vaccine } from '@/types/vaccine';
 
/** Una vacuna de la lista. Marca si la próxima dosis ya está vencida. */
export function VaccineItem({ vaccine }: { vaccine: Vaccine }) {
  const overdue = vaccine.nextDoseDate !== null && new Date(vaccine.nextDoseDate) < new Date();
 
  return (
    <li className="flex items-start justify-between gap-3 border-b border-navy-50 py-2 last:border-0">
      <div>
        <p className="text-sm font-medium text-navy-900">{vaccine.name}</p>
        <p className="text-xs text-navy-500">Aplicada: {formatDate(vaccine.applicationDate)}</p>
      </div>
      {vaccine.nextDoseDate && (
        <Badge tone={overdue ? 'danger' : 'success'}>
          {overdue ? 'Vencida' : `Próxima: ${formatDate(vaccine.nextDoseDate)}`}
        </Badge>
      )}
    </li>
  );
}