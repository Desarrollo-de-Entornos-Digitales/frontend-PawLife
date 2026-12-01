'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar, Skeleton } from '@/components/ui';
import { useMyPets } from '@/hooks/useMyPets';
import { SPECIES_LABEL } from '@/lib/formatters';
import type { User } from '@/types/auth';
import type { PetSpecies } from '@/types/pet';

/** La navbar es clara en los dos modos; solo el menú móvil se oscurece. */
function styles(inDrawer: boolean) {
  const dark = (classes: string) => (inDrawer ? classes : '');
  const muted = `text-navy-500 ${dark('dark:text-navy-100')}`;
  return {
    muted,
    row: `flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-navy-900 transition-[transform,background-color] duration-150 hover:bg-navy-50 active:scale-[0.98] ${dark('dark:text-cream-100 dark:hover:bg-navy-700')}`,
    title: `px-3 pb-1 pt-2 text-xs font-medium ${muted}`,
    note: `px-3 py-2 text-sm ${muted}`,
  };
}

/**
 * Dos pasos: primero la especie y después la mascota. Al tocar la mascota se
 * abre /pets/[id]/medications. Lo usan la navbar y el menú móvil.
 */
export function MedicationsPicker({
  user,
  onNavigate,
  inDrawer = false,
}: {
  user: User;
  onNavigate: () => void;
  inDrawer?: boolean;
}) {
  const { pets, loading, error, retry } = useMyPets(user);
  const [species, setSpecies] = useState<PetSpecies | null>(null);
  const css = styles(inDrawer);

  if (loading) {
    return (
      <div className="space-y-2 p-3" role="status" aria-label="Cargando mascotas">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p className={css.note} role="alert">{error}</p>
        <button type="button" onClick={retry} className={`${css.row} font-semibold`}>
          Reintentar
        </button>
      </div>
    );
  }

  if (pets.length === 0) {
    return (
      <div>
        <p className={css.note}>Todavía no hay mascotas registradas.</p>
        <Link href="/feed" onClick={onNavigate} className={`${css.row} font-semibold`}>
          Ir a mis mascotas
        </Link>
      </div>
    );
  }

  if (species === null) {
    // Solo las especies que de verdad tienen alguna mascota.
    const options = (Object.keys(SPECIES_LABEL) as PetSpecies[])
      .map((value) => ({ value, total: pets.filter((pet) => pet.species === value).length }))
      .filter((option) => option.total > 0);

    return (
      <div>
        <p className={css.title}>¿Qué especie es?</p>
        <ul>
          {options.map(({ value, total }) => (
            <li key={value}>
              <button type="button" onClick={() => setSpecies(value)} className={css.row}>
                <span className="flex-1">{SPECIES_LABEL[value]}</span>
                <span className={`text-xs ${css.muted}`}>{total}</span>
                <span aria-hidden="true">›</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div>
      <button type="button" autoFocus onClick={() => setSpecies(null)} className={`${css.row} font-semibold`}>
        <span aria-hidden="true">‹</span>
        {SPECIES_LABEL[species]}
      </button>
      <p className={css.title}>¿De cuál mascota?</p>
      <ul className="max-h-64 overflow-y-auto">
        {pets
          .filter((pet) => pet.species === species)
          .map((pet) => (
            <li key={pet.id}>
              <Link href={`/pets/${pet.id}/medications`} onClick={onNavigate} className={css.row}>
                <Avatar name={pet.name} src={pet.photos?.[0]?.url} size="sm" />
                <span className="truncate">{pet.name}</span>
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
