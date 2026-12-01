'use client';

import { useEffect, useRef, useState } from 'react';
import { MedicationsPicker } from '@/components/medications/MedicationsPicker';
import type { User } from '@/types/auth';

/** Opción «Medicamentos» de la navbar: no navega, abre el menú de dos pasos. */
export function MedicationsMenu({ user, label, active }: { user: User; label: string; active: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      root.current?.querySelector('button')?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className={`flex items-center gap-1 border-b-2 pb-1 text-[15px] transition-colors ${
          active
            ? 'border-gold-500 font-medium text-navy-900'
            : `border-transparent hover:text-navy-900 ${open ? 'text-navy-900' : 'text-navy-500'}`
        }`}
      >
        {label}
        <Chevron open={open} />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-40 mt-3 w-64 origin-top -translate-x-1/2 rounded-xl border border-navy-100 bg-white p-1.5 shadow-card-hover transition-[opacity,scale] duration-150 ease-[var(--ease-out-strong)] starting:scale-[0.97] starting:opacity-0">
          <MedicationsPicker user={user} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
