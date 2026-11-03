'use client';

import { useState } from 'react';
import { Alert, Button, InputSelect, InputText, Modal } from '@/components/ui';
import { ApiError } from '@/lib/api';
import { petsService } from '@/services/pets.service';
import type { PetSex, PetSpecies } from '@/types/pet';

const SPECIES: { value: PetSpecies; label: string }[] = [
  { value: 'dog', label: 'Perro' },
  { value: 'cat', label: 'Gato' },
  { value: 'bird', label: 'Ave' },
  { value: 'rabbit', label: 'Conejo' },
  { value: 'other', label: 'Otro' },
];

const SEX: { value: PetSex; label: string }[] = [
  { value: 'female', label: 'Hembra' },
  { value: 'male', label: 'Macho' },
];

/**
 * Formulario para registrar una mascota (POST /pets).
 *
 * `ownerId` sale del usuario en sesión: el backend lo exige y no debe
 * escribirlo la persona. Al guardar, avisa al feed para que recargue.
 */
export function AddPetModal({
  open,
  ownerId,
  onClose,
  onCreated,
}: {
  open: boolean;
  ownerId: number;
  onClose: () => void;
  onCreated: () => void;
}) {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies | ''>('');
  const [breed, setBreed] = useState('');
  const [sex, setSex] = useState<PetSex | ''>('');
  const [birthDate, setBirthDate] = useState('');

  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nameError =
    touched && name.trim().length === 0
      ? 'El nombre es obligatorio.'
      : touched && name.trim().length > 80
        ? 'Máximo 80 caracteres.'
        : undefined;
  const speciesError = touched && species === '' ? 'Elige una especie.' : undefined;
  // El backend no acepta fechas futuras como nacimiento.
  const birthError =
    touched && birthDate !== '' && birthDate > new Date().toISOString().slice(0, 10)
      ? 'La fecha no puede ser futura.'
      : undefined;

  const reset = () => {
    setName(''); setSpecies(''); setBreed(''); setSex(''); setBirthDate('');
    setTouched(false); setError(null);
  };

  const close = () => {
    if (saving) return;
    reset();
    onClose();
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    setError(null);

    if (name.trim().length === 0 || name.trim().length > 80 || species === '' || birthError) return;

    setSaving(true);
    try {
      await petsService.create({
        name: name.trim(),
        species,
        ownerId,
        ...(breed.trim() ? { breed: breed.trim() } : {}),
        ...(sex ? { sex } : {}),
        ...(birthDate ? { birthDate } : {}),
      });
      reset();
      onCreated();
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'No se pudo registrar la mascota.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} title="Agregar mascota" onClose={close}>
      <form onSubmit={onSubmit} className="space-y-4 text-navy-900">
        {error && <Alert tone="error">{error}</Alert>}

        <InputText
          label="Nombre"
          name="pet-name"
          value={name}
          onChange={setName}
          placeholder="Luna"
          error={nameError}
          required
        />
        <InputSelect
          label="Especie"
          name="pet-species"
          value={species}
          onChange={(value) => setSpecies(value as PetSpecies | '')}
          options={SPECIES}
          placeholder="Elige una especie"
          error={speciesError}
          required
        />
        <InputText
          label="Raza"
          name="pet-breed"
          value={breed}
          onChange={setBreed}
          placeholder="Criolla"
        />
        <InputSelect
          label="Sexo"
          name="pet-sex"
          value={sex}
          onChange={(value) => setSex(value as PetSex | '')}
          options={SEX}
          placeholder="Sin especificar"
        />
        <InputText
          label="Fecha de nacimiento"
          name="pet-birth"
          type="date"
          value={birthDate}
          onChange={setBirthDate}
          error={birthError}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={close} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" loading={saving}>
            Guardar
          </Button>
        </div>
      </form>
    </Modal>
  );
}
