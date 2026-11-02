import type { AlertProps } from '@/components/types';

/** Mensaje de info, éxito o error. Se usa para los errores del backend. */
const TONES: Record<AlertProps['tone'], string> = {
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
};

export function Alert({ tone, children, onDismiss }: AlertProps) {
    return (
    <div
        role={tone === 'error' ? 'alert' : 'status'}
        className={`flex items-start justify-between gap-3 rounded-md border px-3 py-2 text-sm ${TONES[tone]}`}
    >
        <div>{children}</div>
        {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Cerrar" className="text-current opacity-60 hover:opacity-100">
            ×
        </button>
        )}
    </div>
    );
}
