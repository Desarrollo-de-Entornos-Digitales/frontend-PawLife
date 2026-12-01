/**
 * Campos de los formularios de citas y recordatorios, con las medidas del Figma.
 * Cada uno muestra su error debajo y lo anuncia con aria-describedby.
 */
import { Icon, type IconName } from './icons';

interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
}

const CONTROL =
  'w-full rounded-md border-[1.5px] bg-white px-4 py-3.5 text-base leading-[26px] text-navy-900 outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-navy-300 focus-visible:ring-2 focus-visible:ring-navy-300 dark:bg-[#d9d9d9] dark:text-[#16282f] dark:placeholder:text-[#45606e]';

const borderFor = (error?: string | null) =>
  error ? 'border-red-500' : 'border-navy-100 dark:border-navy-300';

const ICON = 'pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy-500 dark:text-navy-700';

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium leading-5">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-xs leading-[18px] text-red-600 dark:text-[#ffb3b3]">
          {error}
        </p>
      )}
    </div>
  );
}

const a11y = (name: string, error?: string | null) => ({
  id: name,
  name,
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? `${name}-error` : undefined,
});

export function TextField({
  placeholder,
  maxLength,
  ...props
}: FieldProps & { placeholder?: string; maxLength?: number }) {
  return (
    <Field {...props}>
      <input
        {...a11y(props.name, props.error)}
        type="text"
        value={props.value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(event) => props.onChange(event.target.value)}
        className={`${CONTROL} ${borderFor(props.error)}`}
      />
    </Field>
  );
}

export function TextAreaField({ placeholder, ...props }: FieldProps & { placeholder?: string }) {
  return (
    <Field {...props}>
      <textarea
        {...a11y(props.name, props.error)}
        value={props.value}
        placeholder={placeholder}
        onChange={(event) => props.onChange(event.target.value)}
        className={`h-28 resize-y ${CONTROL} ${borderFor(props.error)}`}
      />
    </Field>
  );
}

export function SelectField({
  options,
  placeholder,
  ...props
}: FieldProps & { options: readonly { value: string; label: string }[]; placeholder?: string }) {
  return (
    <Field {...props}>
      <div className="relative">
        <select
          {...a11y(props.name, props.error)}
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
          className={`appearance-none truncate pr-11 ${CONTROL} ${borderFor(props.error)} ${
            props.value === '' ? '!text-navy-300 dark:!text-[#45606e]' : ''
          }`}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-navy-900">
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" className={ICON} />
      </div>
    </Field>
  );
}

/** Fecha u hora con el selector del navegador y el ícono del Figma. */
export function PickerField({ type, ...props }: FieldProps & { type: 'date' | 'time' }) {
  const icon: IconName = type === 'date' ? 'calendar' : 'clock';

  return (
    <Field {...props}>
      <div className="relative">
        <input
          {...a11y(props.name, props.error)}
          type={type}
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
          // El indicador nativo queda invisible pero se puede tocar, sobre nuestro ícono.
          className={`h-[57px] appearance-none pr-11 ${CONTROL} ${borderFor(props.error)} ${
            props.value === '' ? '!text-navy-300 dark:!text-[#45606e]' : ''
          } [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-3 [&::-webkit-calendar-picker-indicator]:size-6 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0`}
        />
        <Icon name={icon} className={ICON} />
      </div>
    </Field>
  );
}
