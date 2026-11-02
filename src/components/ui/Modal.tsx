'use client';

import { useEffect } from 'react';
import type { ModalProps } from '@/components/types';

/**
 * Modal sencillo. Se cierra con Escape o pulsando el fondo.
 */
export function Modal({ open, title, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        // Evita que el clic dentro del modal lo cierre.
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-xl bg-white p-5 shadow-card-hover"
      >
        {title && <h2 className="mb-3 font-display text-xl font-medium text-navy-900">{title}</h2>}
        {children}
      </div>
    </div>
  );
}