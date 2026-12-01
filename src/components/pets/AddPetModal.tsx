'use client';

import { useEffect, useState } from 'react';
import { Alert, Button, InputSelect, InputText, Modal } from '@/components/ui';
import { ApiError } from '@/lib/api';
import { petsService } from '@/services/pets.service';
import { useNotificationsStore } from '@/store/notifications.store';
import type { User } from '@/types/auth';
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
 * Si quien tiene la sesión es dueño, `ownerId` viene de su sesión.
 * Si es veterinario, pide explícitamente a qué dueño pertenece la mascota
 * para no asignarla por error al veterinario.
 */
export function AddPetModal({
  open,
  ownerId,
  isVet = false,
  onClose,
  onCreated,
}: {
  open: boolean;
  ownerId: number;
  isVet?: boolean;
  onClose: () => void;
  onCreated: () => void;
}) {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies | ''>('');
  const [breed, setBreed] = useState('');
  const [sex, setSex] = useState<PetSex | ''>('');
  const [birthDate, setBirthDate] = useState('');
  const [selectedOwnerId, setSelectedOwnerId] = useState('');

  const [ownersState, setOwnersState] = useState<{
    loaded: boolean;
    owners: User[];
    forbidden: boolean;
  }>({ loaded: false, owners: [], forbidden: false });

  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !isVet) return;
    let cancelled = false;
    petsService
      .listOwners()
      .then((owners) => {
        if (!cancelled) setOwnersState({ loaded: true, owners, forbidden: false });
      })
      .catch(() => {
        if (!cancelled) setOwnersState({ loaded: true, owners: [], forbidden: true });
      });
    return () => {
      cancelled = true;
    };
  }, [open, isVet]);

  const parsedTargetOwnerId = isVet ? Number(selectedOwnerId) : ownerId;
  const ownerError =
    touched &&
    isVet &&
    (!Number.isInteger(parsedTargetOwnerId) || parsedTargetOwnerId <= 0)
      ? 'Indica el dueño de la mascota.'
      : undefined;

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
    setName('');
    setSpecies('');
    setBreed('');
    setSex('');
    setBirthDate('');
    setSelectedOwnerId('');
    setTouched(false);
    setError(null);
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

    if (
      name.trim().length === 0 ||
      name.trim().length > 80 ||
      species === '' ||
      birthError ||
      (isVet && (!Number.isInteger(parsedTargetOwnerId) || parsedTargetOwnerId <= 0))
    ) {
      return;
    }

    setSaving(true);
    try {
      await petsService.create({
        name: name.trim(),
        species,
        ownerId: parsedTargetOwnerId,
        ...(breed.trim() ? { breed: breed.trim() } : {}),
        ...(sex ? { sex } : {}),
        ...(birthDate ? { birthDate } : {}),
      });
      useNotificationsStore.getState().addNotification('success', 'Mascota registrada');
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
      {/* noValidate: los errores los muestra la app en español, no el aviso nativo del navegador. */}
      <form onSubmit={onSubmit} noValidate className="space-y-4 text-navy-900">
        {error && <Alert tone="error">{error}</Alert>}

        {isVet && ownersState.loaded && !ownersState.forbidden && (
          <InputSelect
            label="Dueño"
            name="pet-owner"
            value={selectedOwnerId}
            onChange={setSelectedOwnerId}
            options={ownersState.owners.map((owner) => ({
              value: String(owner.id),
              label: `${owner.name} (${owner.email})`,
            }))}
            placeholder="Selecciona un dueño"
            error={ownerError}
            required
          />
        )}

        {isVet && ownersState.loaded && ownersState.forbidden && (
          <InputText
            label="ID del dueño"
            name="pet-owner-id"
            value={selectedOwnerId}
            onChange={setSelectedOwnerId}
            placeholder="Ej. 7"
            hint="Ingresa el identificador del dueño registrado."
            error={ownerError}
            required
          />
        )}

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
