'use client';

import { useState } from 'react';
import { PetFilters } from '@/components/pets/PetFilters';
import { PetGrid } from '@/components/pets/PetGrid';
import { Alert, Pagination } from '@/components/ui';
import { useDebounce } from '@/hooks/useDebounce';
import { usePets } from '@/hooks/usePets';
import type { PetSex, PetSpecies } from '@/types/pet';

/** Feed principal: listado de mascotas con filtros y paginación. */
export default function FeedPage() {
  const [search, setSearch] = useState('');
  const [species, setSpecies] = useState<PetSpecies | ''>('');
  const [sex, setSex] = useState<PetSex | ''>('');
  const [page, setPage] = useState(1);

  // Espera a que deje de escribir antes de pedir al backend.
  const debouncedSearch = useDebounce(search);

  const { items, meta, loading, error } = usePets({
    name: debouncedSearch || undefined,
    species: species || undefined,
    sex: sex || undefined,
    page,
  });

  // Al cambiar un filtro volvemos a la página 1: si no, podríamos
  // quedar en una página que ya no existe con el filtro nuevo.
  const resetAnd = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight text-navy-900">Mascotas</h1>
        <p className="text-sm text-navy-500">
          {meta ? `${meta.total} en total` : 'Cargando…'}
        </p>
      </div>

      <PetFilters
        name={search}
        species={species}
        sex={sex}
        onNameChange={resetAnd(setSearch)}
        onSpeciesChange={resetAnd(setSpecies)}
        onSexChange={resetAnd(setSex)}
      />

      {error && <Alert tone="error">{error}</Alert>}

      {!error && <PetGrid pets={items} loading={loading} />}

      {meta && (
        <Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}
    </div>
  );
}
