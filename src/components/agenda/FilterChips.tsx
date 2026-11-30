import { chip } from './styles';

/** Grupo de chips donde solo uno está activo. */
export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
  onCard = false,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Dentro de una tarjeta blanca los chips no cambian en modo oscuro. */
  onCard?: boolean;
}) {
  const active = onCard ? chip.activeOnCard : chip.active;
  const inactive = onCard ? chip.inactiveOnCard : chip.inactive;

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`${chip.base} ${option.value === value ? active : inactive}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
