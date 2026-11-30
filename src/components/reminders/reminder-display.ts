/** Textos y estados de un recordatorio, como en el Figma. */
import { badge } from '@/components/agenda/styles';
import { formatDayMonth, formatLongDate, formatTime, isSameDay } from '@/lib/agenda-dates';
import type { ReminderType, ReminderWithPet } from '@/types/reminder';

export const TYPE_LABEL: Record<ReminderType, string> = {
  vaccine: 'Vacuna',
  medication: 'Medicamento',
  checkup: 'Control',
  deworming: 'Desparasitación',
  other: 'Otro',
};

export const DUE = {
  done: { label: 'Completado', tone: badge.success },
  overdue: { label: 'Vencido', tone: badge.danger },
  today: { label: 'Hoy', tone: badge.warning },
  upcoming: { label: 'Próximo', tone: badge.neutral },
};

export function dueState(reminder: ReminderWithPet, completed: boolean, now = new Date()) {
  if (completed) return DUE.done;
  const date = new Date(reminder.remindAt);
  if (isSameDay(date, now)) return DUE.today;
  return date < now ? DUE.overdue : DUE.upcoming;
}

/** 'Vacuna de Michi, 5 de diciembre a las 9:00 a. m.' */
export function reminderSubtitle(reminder: ReminderWithPet, now = new Date()): string {
  const date = new Date(reminder.remindAt);
  const pet = reminder.pet?.name;
  // La mascota solo se nombra si el título no la nombra ya.
  const about = pet && !reminder.title.includes(pet) ? ` de ${pet}` : '';
  const day = isSameDay(date, now)
    ? 'hoy'
    : date.getFullYear() === now.getFullYear()
      ? formatDayMonth(date)
      : formatLongDate(date);

  return `${TYPE_LABEL[reminder.type] ?? TYPE_LABEL.other}${about}, ${day} a las ${formatTime(date)}`;
}

/** Primero los pendientes, del más cercano al más lejano; luego los completados, del más reciente al más antiguo. */
export function sortReminders(reminders: ReminderWithPet[]): ReminderWithPet[] {
  const time = (item: ReminderWithPet) => new Date(item.remindAt).getTime();

  return [...reminders].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return a.completed ? time(b) - time(a) : time(a) - time(b);
  });
}
