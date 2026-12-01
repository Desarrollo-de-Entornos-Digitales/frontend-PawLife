'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Alert, Button, InputSelect, InputText } from '@/components/ui';
import { PhotoImg } from '@/components/ui/PhotoImg';
import { ACCEPTED_PHOTO_TYPES } from '@/lib/media';
import type { Pet, PetSex, PetSpecies, UpdatePetInput } from '@/types/pet';

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

const SPECIES_OPTIONS: { value: PetSpecies; label: string }[] = [
  { value: 'dog', label: 'Perro' },
  { value: 'cat', label: 'Gato' },
  { value: 'bird', label: 'Ave' },
  { value: 'rabbit', label: 'Conejo' },
  { value: 'other', label: 'Otro' },
];

const SEX_OPTIONS: { value: PetSex; label: string }[] = [
  { value: 'female', label: 'Hembra' },
  { value: 'male', label: 'Macho' },
];

export interface EditPetSubmitPayload {
  pet: UpdatePetInput;
  weightKg?: number;
}

interface EditPetFormProps {
  pet: Pet;
  initialWeight: number | null;
  canEditWeight?: boolean;
  saving: boolean;
  error: string | null;
  onSubmit: (payload: EditPetSubmitPayload) => Promise<void>;
  dangerAction?: React.ReactNode;
}

/**
 * Formulario de edición de mascota fiel al prototipo de Figma:
 * 1 columna en móvil y 2 columnas en escritorio con la foto a la izquierda.
 */
export function EditPetForm({
  pet,
  initialWeight,
  canEditWeight = false,
  saving,
  error,
  onSubmit,
  dangerAction,
}: EditPetFormProps) {
  const [name, setName] = useState(pet.name);
  const [species, setSpecies] = useState<PetSpecies>(pet.species);
  const [breed, setBreed] = useState(pet.breed ?? '');
  const [sex, setSex] = useState<PetSex | ''>(pet.sex ?? '');
  const [birthDate, setBirthDate] = useState(pet.birthDate ? pet.birthDate.slice(0, 10) : '');
  const [weight, setWeight] = useState(initialWeight !== null ? String(initialWeight) : '');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError('Usa una imagen JPG, PNG, WEBP o GIF.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('La imagen no puede superar los 5 MB.');
      return;
    }

    setPhotoError(null);
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const nameError =
    touched && name.trim().length === 0
      ? 'El nombre es obligatorio.'
      : touched && name.trim().length > 80
        ? 'Máximo 80 caracteres.'
        : undefined;

  const today = new Date().toISOString().slice(0, 10);
  const birthError =
    touched && birthDate !== '' && birthDate > today
      ? 'La fecha no puede ser futura.'
      : undefined;

  const normalizedWeight = weight.trim().replace(',', '.');
  const parsedWeight = normalizedWeight === '' ? null : Number(normalizedWeight);
  const weightError =
    touched &&
    canEditWeight &&
    normalizedWeight !== '' &&
    (Number.isNaN(parsedWeight) || parsedWeight === null || parsedWeight <= 0 || parsedWeight > 500)
      ? 'Ingresa un peso válido mayor a 0.'
      : undefined;

  const hasValidationErrors = Boolean(nameError || birthError || weightError);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);

    if (
      name.trim().length === 0 ||
      name.trim().length > 80 ||
      (birthDate !== '' && birthDate > today) ||
      (canEditWeight &&
        normalizedWeight !== '' &&
        (Number.isNaN(parsedWeight) || parsedWeight === null || parsedWeight <= 0 || parsedWeight > 500))
    ) {
      return;
    }

    await onSubmit({
      pet: {
        name: name.trim(),
        species,
        breed: breed.trim() || undefined,
        sex: sex || undefined,
        birthDate: birthDate || undefined,
        ...(photoFile ? { photo: photoFile } : {}),
      },
      weightKg: canEditWeight && parsedWeight !== null ? parsedWeight : undefined,
    });
  };

  const currentPhoto = photoPreview ?? pet.photos?.[0]?.url;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-navy-100 bg-white p-6 shadow-card dark:border-navy-300 dark:bg-navy-900 dark:text-cream-50 sm:p-8"
    >
      <h1 className="mb-5 font-display text-2xl font-semibold text-navy-900 dark:text-cream-100">
        Editar mascota
      </h1>

      {(error || hasValidationErrors) && (
        <div className="mb-6">
          <Alert tone="error">
            {error ?? 'Revisa los campos marcados para guardar los cambios de la mascota.'}
          </Alert>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-8">
        <div className="flex flex-col items-center gap-3">
          <div className="aspect-square w-full max-w-[180px] overflow-hidden rounded-xl bg-gold-100">
            <PhotoImg
              src={currentPhoto}
              alt={pet.name}
              className="h-full w-full object-cover"
              fallback={
                <Image
                  src="/pets/edit-cat.svg"
                  alt={`Foto predeterminada de ${pet.name}`}
                  width={180}
                  height={180}
                  className="h-full w-full object-contain"
                />
              }
            />
          </div>

          <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-cream-300 bg-cream-100 px-4 py-1.5 text-sm font-medium text-navy-900 transition-colors hover:bg-cream-200 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold-500">
            <span>Cambiar foto</span>
            <input
              type="file"
              accept={ACCEPTED_PHOTO_TYPES.join(',')}
              onChange={handlePhotoChange}
              className="sr-only"
            />
          </label>

          {photoError && (
            <p className="text-center text-xs text-red-500">{photoError}</p>
          )}
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <InputText
              label="Nombre"
              name="edit-pet-name"
              value={name}
              onChange={setName}
              placeholder="Luna"
              error={nameError}
              required
            />
            <InputSelect
              label="Sexo"
              name="edit-pet-sex"
              value={sex}
              onChange={(value) => setSex(value as PetSex | '')}
              options={SEX_OPTIONS}
              placeholder="Sin especificar"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InputSelect
              label="Especie"
              name="edit-pet-species"
              value={species}
              onChange={(value) => setSpecies(value as PetSpecies)}
              options={SPECIES_OPTIONS}
              required
            />
            <InputText
              label="Fecha de nacimiento"
              name="edit-pet-birth"
              type="date"
              value={birthDate}
              onChange={setBirthDate}
              error={birthError}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InputText
              label="Raza"
              name="edit-pet-breed"
              value={breed}
              onChange={setBreed}
              placeholder="Criolla"
            />
            {canEditWeight ? (
              <InputText
                label="Peso (kg)"
                name="edit-pet-weight"
                value={weight}
                onChange={setWeight}
                placeholder="12.5"
                error={weightError}
              />
            ) : (
              <div className="space-y-1.5">
                <label htmlFor="edit-pet-weight-readonly" className="block text-sm font-semibold">
                  Peso (kg)
                </label>
                <input
                  id="edit-pet-weight-readonly"
                  type="text"
                  readOnly
                  value={initialWeight !== null ? `${initialWeight} kg` : 'Sin registro'}
                  className="w-full cursor-not-allowed rounded-md border border-navy-100 bg-navy-50 px-3.5 py-2.5 text-sm text-navy-500 outline-none"
                />
                <p className="text-xs opacity-60">El peso lo registra el veterinario.</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy-50 pt-5 dark:border-navy-700">
            <div>{dangerAction}</div>
            <div className="flex items-center gap-3">
              <Link
                href={`/pets/${pet.id}`}
                className="rounded-full border border-navy-300 px-5 py-2.5 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-navy-50 dark:border-cream-100 dark:text-cream-100 dark:hover:bg-navy-700"
              >
                Cancelar
              </Link>
              <Button type="submit" variant="primary" loading={saving}>
                Guardar cambios
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
