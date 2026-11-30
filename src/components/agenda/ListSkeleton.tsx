import { surface } from './styles';

/** Carga: cuatro filas con la forma de las reales. */
export function ListSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className={`flex animate-pulse flex-col gap-3 p-3 md:p-6 ${surface}`}>
      {[0, 1, 2, 3].map((row) => (
        <div
          key={row}
          aria-hidden="true"
          className="flex items-center gap-4 rounded-md border border-navy-100 p-4"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="h-3.5 w-full max-w-[280px] rounded-sm bg-cream-200" />
            <span className="h-3.5 w-full max-w-[360px] rounded-sm bg-cream-200" />
          </div>
          <span className="h-7 w-24 shrink-0 rounded-full bg-cream-200" />
        </div>
      ))}
    </div>
  );
}
