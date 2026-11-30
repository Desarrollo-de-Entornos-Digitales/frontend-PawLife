import { api } from '@/lib/api';
import type { Photo } from '@/types/pet';

export interface UploadPhotoInput {
  petId: number;
  photo: File;
  description?: string;
  takenAt?: string;
}

/**
 * Servicio del álbum de fotos (/photos).
 *
 * Para subir imágenes enviamos FormData sin fijar Content-Type manualmente:
 * src/lib/api.ts lo detecta y deja que el navegador incluya el boundary.
 */
export const photosService = {
  /** GET /photos?petId=... */
  listByPet: async (petId: number): Promise<Photo[]> => {
    const raw = await api.get<Photo[] | { items: Photo[] }>('/photos', {
      query: { petId },
    });
    return Array.isArray(raw) ? raw : raw?.items ?? [];
  },

  /** POST /photos (multipart/form-data) */
  upload: (input: UploadPhotoInput) => {
    const form = new FormData();
    form.append('petId', String(input.petId));
    form.append('photo', input.photo);
    if (input.description) form.append('description', input.description);
    if (input.takenAt) form.append('takenAt', input.takenAt);
    return api.post<Photo>('/photos', form);
  },

  /** DELETE /photos/:id */
  delete: (id: number) => api.delete<void>(`/photos/${id}`),
};
