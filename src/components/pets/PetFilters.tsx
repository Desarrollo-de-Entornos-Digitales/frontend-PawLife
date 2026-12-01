
'use client';

import type { PetSex, PetSpecies } from '@/types/pet';

interface PetFiltersProps {
  name: string;
  species: PetSpecies | '';
  sex: PetSex | '';
  onNameChange: (value: string) => void;
  onSpeciesChange: (value: PetSpecies | '') => void;
  onSexChange: (value: PetSex | '') => void;
}

const SPECIES: { value: PetSpecies | ''; label: string }[] = [
  { value: '', label: 'Todas' },
  { value: 'dog', label: 'Perros' },
  { value: 'cat', label: 'Gatos' },
  { value: 'bird', label: 'Aves' },
  { value: 'rabbit', label: 'Conejos' },
  { value: 'other', label: 'Otros' },
];

const SEXES: { value: PetSex | ''; label: string }[] = [
  { value: '', label: 'Todos' },
  { value: 'male', label: 'Machos' },
  { value: 'female', label: 'Hembras' },
];

const CHIP_BASE =
  'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors';

const CHIP_ACTIVE =
  'bg-navy-900 text-cream-100 dark:bg-white dark:text-navy-900';

const CHIP_INACTIVE =
  'border border-navy-100 bg-white text-navy-900 hover:border-navy-300 dark:border-navy-300 dark:bg-navy-900 dark:text-cream-100 dark:hover:bg-navy-700';

export function PetFilters({
  name,
  species,
  sex,
  onNameChange,
  onSpeciesChange,
  onSexChange,
}: PetFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative lg:w-[320px] lg:shrink-0">
        <SearchIcon />
        <input
          type="search"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Buscar por nombre..."
          aria-label="Buscar por nombre"
          className="w-full rounded-full border border-navy-300 bg-white py-3 pl-11 pr-4 text-sm text-navy-900 outline-none placeholder:text-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-100 dark:bg-navy-50 dark:text-navy-900 dark:placeholder:text-navy-500"
        />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium text-navy-700 dark:text-cream-100">
          Especie
        </span>
        <div
          role="group"
          aria-label="Filtrar por especie"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          {SPECIES.map(({ value, label }) => {
            const active = species === value;

            return (
              <button
                key={label}
                type="button"
                onClick={() => onSpeciesChange(value)}
                aria-pressed={active}
                className={`${CHIP_BASE} ${
                  active ? CHIP_ACTIVE : CHIP_INACTIVE
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium text-navy-700 dark:text-cream-100">
          Sexo
        </span>
        <div
          role="group"
          aria-label="Filtrar por sexo"
          className="flex gap-2"
        >
          {SEXES.map(({ value, label }) => {
            const active = sex === value;

            return (
              <button
                key={label}
                type="button"
                onClick={() => onSexChange(value)}
                aria-pressed={active}
                className={`${CHIP_BASE} ${
                  active ? CHIP_ACTIVE : CHIP_INACTIVE
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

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
