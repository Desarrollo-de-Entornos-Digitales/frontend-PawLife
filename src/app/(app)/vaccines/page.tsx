'use client';

import { useState } from 'react';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { ListSkeleton } from '@/components/agenda/ListSkeleton';
import { StateMessage } from '@/components/agenda/StateMessage';
import { surface } from '@/components/agenda/styles';
import { PetPicker } from '@/components/pets/PetPicker';
import { Pagination } from '@/components/ui';
import { usePets } from '@/hooks/usePets';
import { useSessionStore } from '@/store/session.store';

const PAGE_SIZE = 5;

/**
 * «Vacunas» de la navbar. Las vacunas son de una mascota, así que esta
 * pantalla pide elegir una y lleva a /pets/[id]/vaccines.
 */
export default function VaccinesIndexPage() {
  const user = useSessionStore((s) => s.user);
  const [page, setPage] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);

  const { items, meta, loading, error } = usePets({
    // El dueño solo ve las suyas; el veterinario ve todas.
    ownerId: user?.role.name === 'owner' ? user.id : undefined,
    page,
    limit: PAGE_SIZE,
    reloadToken,
  });

  return (
    <AgendaCanvas>
      <AgendaSection title="Vacunas" subtitle="Elige una mascota para ver su historial de vacunación.">
        {error ? (
          <StateMessage
            art="error"
            title="No pudimos cargar tus mascotas"
            text="Revisa tu conexión e inténtalo de nuevo."
            actionLabel="Reintentar"
            onAction={() => setReloadToken((value) => value + 1)}
          />
        ) : loading ? (
          <ListSkeleton label="Cargando tus mascotas" />
        ) : items.length === 0 ? (
          <StateMessage
            art="empty"
            title="Aún no hay mascotas"
            text="Agrega una mascota desde «Mis mascotas» para ver sus vacunas."
          />
        ) : (
          <div className={`flex flex-col gap-3 p-3 md:p-6 ${surface}`}>
            <PetPicker pets={items} hrefFor={(pet) => `/pets/${pet.id}/vaccines`} actionLabel="Ver vacunas" />
            {meta && (
              <div className="pt-3 empty:hidden">
                <Pagination
                  page={meta.page}
                  totalPages={meta.totalPages}
                  total={meta.total}
                  limit={meta.limit}
                  onPageChange={setPage}
                />
              </div>
            )}
          </div>
        )}
      </AgendaSection>
    </AgendaCanvas>
  );
}
