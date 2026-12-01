import type { ReactNode } from 'react';
import { surface } from '@/components/agenda/styles';
import { Alert, Skeleton } from '@/components/ui';

/** Estilo de la acción del encabezado: «+ Agregar», «Ver todos». */
export const sectionAction =
  'inline-flex h-11 shrink-0 items-center rounded-full px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-navy-50';

/**
 * Tarjeta de una sección del detalle de mascota (Vacunas, Citas y Medicamentos):
 * título, acción y la lista, con los estados de carga, error y vacío en un solo
 * sitio para que las tres se vean igual.
 */
export function DetailSection({
  title,
  action,
  loading,
  error,
  empty,
  children,
}: {
  title: string;
  action?: ReactNode;
  loading: boolean;
  error: string | null;
  /** Frase del estado vacío; si hay filas no se pasa. */
  empty?: string | false;
  children: ReactNode;
}) {
  return (
    <section className={`flex flex-col gap-3.5 p-4 md:p-6 ${surface}`}>
      <header className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-medium leading-7">{title}</h2>
        {action}
      </header>

      {loading ? (
        <div className="space-y-2.5">
          <Skeleton className="h-[70px] w-full rounded-md" />
          <Skeleton className="h-[70px] w-full rounded-md" />
        </div>
      ) : error ? (
        <Alert tone="error">{error}</Alert>
      ) : empty ? (
        <p className="py-4 text-sm text-navy-500">{empty}</p>
      ) : (
        <ul className="flex flex-col gap-2.5">{children}</ul>
      )}
    </section>
  );
}

/** Fila de una sección: dato principal, una línea de apoyo y la insignia. */
export function DetailRow({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: ReactNode;
  badge: ReactNode;
}) {
  return (
    <li className="flex min-h-[70px] items-center justify-between gap-3 rounded-md border-[1.5px] border-navy-100 px-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="text-xs leading-[18px] text-navy-500">{subtitle}</p>
      </div>
      {badge}
    </li>
  );
}
