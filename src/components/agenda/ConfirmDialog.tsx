'use client';

import { Dialog } from './Dialog';
import { buttons } from './styles';

/** Pide confirmación antes de una acción que no se hace por accidente. */
export function ConfirmDialog({
  title,
  message,
  keepLabel,
  confirmLabel,
  busy,
  onKeep,
  onConfirm,
}: {
  title: string;
  message: string;
  keepLabel: string;
  confirmLabel: string;
  busy: boolean;
  onKeep: () => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog title={title} onClose={onKeep}>
      <p className="text-base leading-[26px] text-navy-500">{message}</p>
      <div className="flex flex-wrap items-center justify-end gap-3 *:px-4! md:*:px-6!">
        <button type="button" className={buttons.text} onClick={onKeep} disabled={busy}>
          {keepLabel}
        </button>
        <button type="button" className={buttons.primary} onClick={onConfirm} disabled={busy} aria-busy={busy}>
          {busy && (
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
          )}
          {confirmLabel}
        </button>
      </div>
    </Dialog>
  );
}
