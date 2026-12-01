/**
 * Tipos de mascotas. Reflejan la entidad `pets` del backend.
 *
 * Ojo: las fechas viajan como texto ISO en el JSON (no como Date), porque
 * JSON no tiene tipo fecha. Si necesitas un Date, conviértelo con new Date(...).
 */

import type { User } from './auth';

export type PetSpecies = 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
export type PetSex = 'male' | 'female';

export interface Pet {
  id: number;
  name: string;
  species: PetSpecies;
  breed: string | null;
  sex: PetSex | null;
  birthDate: string | null; // fecha ISO, p. ej. '2021-05-14'
  active: boolean;
  owner: User;
  photos: Photo[];
  createdAt: string;
  updatedAt: string;
}

/** Foto asociada a una mascota (el backend las sirve bajo /uploads). */
export interface Photo {
  id: number;
  filename: string;
  url: string;
  description?: string | null;
  takenAt?: string | null;
  createdAt?: string;
}

/**
 * Filtros de GET /pets que ya acepta el backend hoy.
 * La paginación (page, limit) se agrega aparte; ver types/api.ts.
 */
export interface PetFilters {
  name?: string;
  species?: PetSpecies;
  sex?: PetSex;
  ownerId?: number;
  active?: boolean;
}

/**
 * Cuerpo para crear una mascota (POST /pets).
 *
 * El backend recibe este endpoint como multipart/form-data, porque el mismo
 * controlador acepta fotos. `ownerId` es obligatorio y sale del usuario en
 * sesión; el resto de campos son opcionales.
 */
export interface CreatePetInput {
  name: string;
  species: PetSpecies;
  ownerId: number;
  breed?: string;
  sex?: PetSex;
  birthDate?: string;
}

/**
 * Cuerpo para actualizar una mascota (PATCH /pets/:id).
 * También viaja como multipart/form-data porque permite adjuntar foto.
 */
export interface UpdatePetInput {
  name?: string;
  species?: PetSpecies;
  ownerId?: number;
  breed?: string;
  sex?: PetSex;
  birthDate?: string;
  active?: boolean;
  photo?: File;
}
