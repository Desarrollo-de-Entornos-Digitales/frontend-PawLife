'use client';

import { useEffect, useRef } from 'react';
import { Icon } from './icons';

/**
 * Diálogo centrado sobre el <dialog> nativo: atrapa el foco, se cierra con
 * Escape y devuelve el foco al botón que lo abrió. Entra con escala .96 → 1.
 */
export function Dialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // Un clic sobre el fondo llega al propio <dialog>.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-[480px] max-w-[calc(100%-48px)] rounded-xl bg-white p-0 text-navy-900 shadow-[0_10px_24px_rgb(33_57_67/0.18)] transition-[opacity,scale] duration-200 ease-out-strong backdrop:bg-navy-900/40 backdrop:transition-opacity backdrop:duration-200 starting:open:scale-[0.96] starting:open:opacity-0 starting:open:backdrop:opacity-0"
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-medium leading-8">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="shrink-0 rounded-full text-navy-500 transition-[scale] duration-160 ease-out-strong active:scale-[0.97]"
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
