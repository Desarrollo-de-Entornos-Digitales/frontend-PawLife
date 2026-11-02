import type { CardBodyProps, CardHeaderProps, CardProps } from '@/components/types';

/** Contenedor con borde y sombra suave. */
export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`rounded-lg border border-navy-100 bg-white shadow-card ${className}`}>
      {children}
    </div>
  );
}

/** Encabezado de la tarjeta: título, subtítulo opcional y una acción a la derecha. */
export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-navy-50 px-4 py-3">
      <div>
        <h3 className="font-display text-lg font-medium text-navy-900">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-navy-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/** Cuerpo de la tarjeta. */
export function CardBody({ children }: CardBodyProps) {
  return <div className="px-4 py-3">{children}</div>;
}