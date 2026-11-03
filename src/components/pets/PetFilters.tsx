'use client';

import { InputText } from '@/components/ui';
import type { PetSex, PetSpecies } from '@/types/pet';

interface PetFiltersProps {
  name: string;
  species: PetSpecies | '';
  sex: PetSex | '';
  onNameChange: (value: string) => void;
  onSpeciesChange: (value: PetSpecies | '') => void;
  onSexChange: (value: PetSex | '') => void;
}

const SELECT = 'w-full rounded-md border border-navy-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-navy-100';

/** Filtros del feed: búsqueda por nombre, especie y sexo. */
export function PetFilters({
  name,
  species,
  sex,
  onNameChange,
  onSpeciesChange,
  onSexChange,
}: PetFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <InputText label="Buscar" name="search" value={name} onChange={onNameChange} placeholder="Nombre de la mascota" />

      <div className="space-y-1">
        <label htmlFor="species" className="block text-sm font-medium text-navy-700">
          Especie
        </label>
        <select
          id="species"
          value={species}
          onChange={(event) => onSpeciesChange(event.target.value as PetSpecies | '')}
          className={SELECT}
        >
          <option value="">Todas</option>
          <option value="dog">Perro</option>
          <option value="cat">Gato</option>
          <option value="bird">Ave</option>
          <option value="rabbit">Conejo</option>
          <option value="other">Otro</option>
        </select>
      </div>

      <div className="space-y-1">
        <label htmlFor="sex" className="block text-sm font-medium text-navy-700">
          Sexo
        </label>
        <select
          id="sex"
          value={sex}
          onChange={(event) => onSexChange(event.target.value as PetSex | '')}
          className={SELECT}
        >
          <option value="">Todos</option>
          <option value="male">Macho</option>
          <option value="female">Hembra</option>
        </select>
      </div>
    </div>
  );
}
