'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MedicationRow } from '@/components/medications/MedicationRow';
import { useMedications } from '@/hooks/useMedications';
import { usePet } from '@/hooks/usePet';

export default function MedicationsPage() {
    const params = useParams<{ id: string }>();
    const petId = Number(params.id);
    const { pet } = usePet(petId);
    const { items, meta, loading, error } = useMedications({ petId, page: 1 });
    const total = meta?.total ?? 0;

    return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
        <Link href={`/pets/${petId}`} className="text-sm text-navy-500 hover:text-navy-900 dark:text-cream-100">
        ← Volver al detalle de {pet?.name ?? 'la mascota'}
        </Link>

        <section className="space-y-6 rounded-xl bg-white/10 p-8">
        <div>
            <h1 className="font-display text-[32px] font-semibold leading-10 text-navy-900 dark:text-cream-100">
            Medicamentos de {pet?.name ?? ''}
            </h1>
            <p className="font-medium text-navy-500 dark:text-cream-100">
            {total} {total === 1 ? 'medicamento registrado' : 'medicamentos registrados'}
            </p>
        </div>

        {loading && <p>Cargando...</p>}
        {error && <p className="text-red-500">{error}</p>}
        <ul className="flex flex-col gap-2.5">
            {items.map((m) => (
            <MedicationRow key={m.id} medication={m} />
            ))}
        </ul>
        </section>
    </main>
    );
}