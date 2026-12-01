'use client';

import { useState } from 'react';
import { AddPetModal } from '@/components/pets/AddPetModal';
import { Backdrop } from '@/components/layout/Backdrop';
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
    <div className="relative flex flex-1 flex-col overflow-hidden bg-cream-100 dark:bg-navy-900">
      <Backdrop />

      {/* Panel translúcido: en el Figma mide 1255 x 630. */}
      <div className="relative z-10 mx-auto w-full max-w-[1271px] px-2 py-4 sm:px-4 sm:py-6">
        <div className="space-y-6 rounded-xl border border-white/60 bg-cream-50/70 p-5 backdrop-blur-sm dark:border-navy-300 dark:bg-white/10 sm:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[32px] font-semibold leading-tight text-navy-900 dark:text-cream-100">
            Mis mascotas
          </h1>
          <p className="mt-0.5 text-sm text-navy-500 dark:text-navy-100">{subtitle}</p>
        </div>
        {canCreatePet && <AddPetButton onClick={() => setAdding(true)} />}
      </header>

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
        </div>
      </div>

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
    </div>
  );
}

/** Botón «Agregar mascota» del prototipo: abre el formulario de registro. */
function AddPetButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gold-500 px-5 py-2.5 text-[15px] font-semibold text-navy-900 transition-[transform,background-color] duration-150 ease-[var(--ease-out-strong)] hover:bg-gold-300 active:scale-[0.97] dark:bg-cream-100 dark:text-navy-900 dark:hover:bg-cream-200"
    >
      <span aria-hidden="true" className="text-lg leading-none">+</span>
      Agregar mascota
    </button>
  );
}
