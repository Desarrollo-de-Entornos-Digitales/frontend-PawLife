import { Icon } from '@/components/agenda/icons';
import { badge, rowBox } from '@/components/agenda/styles';
import type { ReminderWithPet } from '@/types/reminder';
import { dueState, reminderSubtitle } from './reminder-display';

/**
 * «Fila de recordatorio» del Figma: círculo, datos, insignia y acciones.
 * `completed` puede adelantarse al backend mientras se guarda.
 */
export function ReminderRow({
  reminder,
  completed = reminder.completed,
  busy = false,
  onToggle,
  actions,
}: {
  reminder: ReminderWithPet;
  completed?: boolean;
  busy?: boolean;
  onToggle?: () => void;
  actions?: React.ReactNode;
}) {
  const due = dueState(reminder, completed);

  return (
    <li className={`flex items-start gap-2 !p-3 md:items-center md:gap-4 md:!p-4 ${rowBox}`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={completed}
        aria-label={`Completado: ${reminder.title}`}
        aria-busy={busy}
        disabled={!onToggle || busy}
        onClick={onToggle}
        className="grid size-11 shrink-0 place-items-center rounded-full transition-[scale] duration-160 ease-out-strong enabled:active:scale-[0.97]"
      >
        <span
          className={`grid size-6 place-items-center rounded-full border-2 text-white transition-[background-color,border-color] duration-200 ease-out-strong ${
            completed ? 'border-green-500 bg-green-500' : 'border-navy-300'
          }`}
        >
          <Icon
            name="tick"
            className={`transition-[opacity,scale] duration-200 ease-out-strong ${
              completed ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
          />
        </span>
      </button>

      <div className="flex min-w-0 flex-1 flex-col items-start gap-2 md:flex-row md:items-center md:gap-4">
        <div className="flex w-full min-w-0 flex-col gap-1 md:flex-1">
          <p
            className={`break-words text-sm font-medium leading-5 transition-colors duration-200 ease-out-strong ${
              completed ? 'text-navy-500' : 'text-navy-900'
            }`}
          >
            {reminder.title}
          </p>
          <p className="text-xs leading-[18px] text-navy-500">{reminderSubtitle(reminder)}</p>
        </div>
        <span className={`${badge.base} ${due.tone}`}>{due.label}</span>
        {actions && <div className="flex shrink-0 gap-1 md:w-[210px] md:justify-end">{actions}</div>}
      </div>
    </li>
  );
}
