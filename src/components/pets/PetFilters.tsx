'use client';

import type { PetSpecies } from '@/types/pet';

interface PetFiltersProps {
  name: string;
  species: PetSpecies | '';
  onNameChange: (value: string) => void;
  onSpeciesChange: (value: PetSpecies | '') => void;
}

/**
 * Filtros del feed, como en el Figma: un buscador por nombre y una fila de
 * chips de especie. El prototipo no tiene filtro de sexo, por eso no está.
 */
const SPECIES: { value: PetSpecies | ''; label: string }[] = [
  { value: '', label: 'Todas' },
  { value: 'dog', label: 'Perros' },
  { value: 'cat', label: 'Gatos' },
  { value: 'bird', label: 'Aves' },
  { value: 'rabbit', label: 'Conejos' },
  { value: 'other', label: 'Otros' },
];

export function PetFilters({ name, species, onNameChange, onSpeciesChange }: PetFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative lg:w-[320px] lg:shrink-0">
        <SearchIcon />
        <input
          type="search"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Buscar por nombre..."
          aria-label="Buscar por nombre"
          className="w-full rounded-full border border-navy-100 bg-white py-3 pl-11 md:py-4 pr-4 text-sm text-navy-900 outline-none placeholder:text-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-100 dark:border-navy-300 dark:bg-navy-50 dark:text-navy-900 dark:placeholder:text-navy-500"
        />
      </div>

      <div
        role="group"
        aria-label="Filtrar por especie"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:px-0 lg:pb-0"
      >
        {SPECIES.map(({ value, label }) => {
          const active = species === value;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSpeciesChange(value)}
              aria-pressed={active}
              className={`shrink-0 rounded-full border-[1.5px] px-4 py-[9px] text-sm leading-[22px] transition-[transform,background-color,color] duration-150 active:scale-[0.97] ${
                active
                  ? 'border-navy-900 bg-navy-900 text-cream-100 dark:border-white dark:bg-white dark:text-navy-900'
                  : 'border-navy-100 bg-white text-navy-900 hover:border-navy-300 dark:border-navy-300 dark:bg-navy-900 dark:text-cream-100 dark:hover:bg-navy-700'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Lupa del buscador. */
function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-300"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
