'use client';

import { Alert, Button, Modal } from '@/components/ui';

interface DeletePetModalProps {
  open: boolean;
  petName: string;
  deleting: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

/**
 * Modal de confirmación para eliminar una mascota.
 * Menciona explícitamente su nombre y advierte que la acción no se puede deshacer.
 */
export function DeletePetModal({
  open,
  petName,
  deleting,
  error,
  onClose,
  onConfirm,
}: DeletePetModalProps) {
  return (
    <Modal open={open} title={`¿Eliminar a ${petName}?`} onClose={() => { if (!deleting) onClose(); }}>
      <div className="space-y-4 text-sm text-navy-700">
        {error && <Alert tone="error">{error}</Alert>}

        <p>
          Vas a eliminar el perfil de <strong className="font-semibold text-navy-900">{petName}</strong>.
          Esta acción no se puede deshacer.
        </p>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose} disabled={deleting}>
            Cancelar
          </Button>
          <button
            type="button"
            disabled={deleting}
            aria-busy={deleting}
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-[15px] font-semibold text-white transition-[transform,background-color] duration-150 ease-[var(--ease-out-strong)] hover:bg-red-500 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100"
          >
            {deleting && (
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
            )}
            Eliminar mascota
          </button>
        </div>
      </div>
    </Modal>
  );
}
