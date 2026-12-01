'use client';

import { useState } from 'react';
import { AddPetModal } from '@/components/pets/AddPetModal';
import { AgendaCanvas, AgendaSection } from '@/components/agenda/AgendaScreen';
import { buttons } from '@/components/agenda/styles';
import { PetFilters } from '@/components/pets/PetFilters';
import { PetGrid } from '@/components/pets/PetGrid';
import { Alert, Pagination } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { useDebounce } from '@/hooks/useDebounce';
import { usePets } from '@/hooks/usePets';
import { hasPermission, isVeterinarian } from '@/lib/permissions';
import type { PetSpecies } from '@/types/pet';

/** Feed principal: listado de mascotas con filtros y paginación. */
export default function FeedPage() {
  const [search, setSearch] = useState('');
  const [species, setSpecies] = useState<PetSpecies | ''>('');
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  // Cambiarlo obliga a usePets a volver a pedir el listado.
  const [reloadToken, setReloadToken] = useState(0);

  const { user } = useAuth();
  const canCreatePet = hasPermission('CREATE_PET');
  const isVet = isVeterinarian();

  // Espera a que deje de escribir antes de pedir al backend.
  const debouncedSearch = useDebounce(search);

  const { items, meta, loading, error } = usePets({
    name: debouncedSearch || undefined,
    species: species || undefined,
    // «Mis mascotas»: un dueño solo ve las suyas.
    ownerId: user?.role.name === 'owner' ? user.id : undefined,
    page,
    reloadToken,
  });

  // Al cambiar un filtro volvemos a la página 1: si no, podríamos
  // quedar en una página que ya no existe con el filtro nuevo.
  const resetAnd = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(1);
  };

  // El subtítulo cambia según el estado, como en el prototipo.
  const subtitle = error
    ? 'No se pudo cargar el listado'
    : loading
      ? 'Cargando tus mascotas…'
      : meta && meta.total > 0
        ? `${meta.total} ${meta.total === 1 ? 'mascota registrada' : 'mascotas registradas'}`
        : 'Todavía no hay registros';

  return (
    <AgendaCanvas>
      <AgendaSection
        title="Mis mascotas"
        subtitle={subtitle}
        action={canCreatePet && <AddPetButton onClick={() => setAdding(true)} />}
      >
        <PetFilters
          name={search}
          species={species}
          onNameChange={resetAnd(setSearch)}
          onSpeciesChange={resetAnd(setSpecies)}
        />

        {error && <Alert tone="error">{error}</Alert>}

        {!error && (
          <PetGrid
            pets={items}
            loading={loading}
            onAddPet={canCreatePet ? () => setAdding(true) : undefined}
          />
        )}

        {meta && !error && (
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            onPageChange={setPage}
          />
        )}
      </AgendaSection>

      {user && canCreatePet && (
        <AddPetModal
          open={adding}
          ownerId={user.id}
          isVet={isVet}
          onClose={() => setAdding(false)}
          onCreated={() => {
            setAdding(false);
            // Vuelve a la primera página para que la nueva mascota se vea.
            setPage(1);
            setReloadToken((value) => value + 1);
          }}
        />
      )}
    </AgendaCanvas>
  );
}

/** Botón «Agregar mascota» del prototipo: abre el formulario de registro. */
function AddPetButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={buttons.gold}>
      <span aria-hidden="true" className="text-lg leading-none">+</span>
      Agregar mascota
    </button>
  );
}
