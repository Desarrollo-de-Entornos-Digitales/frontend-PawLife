'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { AgendaCanvas, AgendaTop } from '@/components/agenda/AgendaScreen';
import { glassPanel, pageText } from '@/components/agenda/styles';
import { BackLink } from '@/components/layout/BackLink';
import { AlbumBook, type OptimisticUpload } from '@/components/pets/AlbumBook';
import { Alert, Button, Skeleton } from '@/components/ui';
import { usePet } from '@/hooks/usePet';
import { usePhotos } from '@/hooks/usePhotos';
import { ACCEPTED_PHOTO_TYPES } from '@/lib/media';
import { ApiError } from '@/lib/api';
import { photosService } from '@/services/photos.service';
import { useNotificationsStore } from '@/store/notifications.store';

// Panel de vidrio de 943 x 630 que envuelve el libro, como en el Figma.
const PANEL = `space-y-5 md:min-h-[630px] md:p-8 ${glassPanel}`;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export default function PetAlbumPage() {
  const params = useParams<{ id: string }>();
  const parsed = Number(params.id);
  const petId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [reloadToken, setReloadToken] = useState(0);
  const [description, setDescription] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [optimisticUpload, setOptimisticUpload] = useState<OptimisticUpload | null>(null);
  const [justUploadedId, setJustUploadedId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const { pet, loading: petLoading, error: petError } = usePet(petId, reloadToken);
  const { photos, loading: photosLoading, error: photosError } = usePhotos(petId, reloadToken);

  useEffect(() => {
    const previewUrl = optimisticUpload?.previewUrl;
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [optimisticUpload]);

  if (petId === null) {
    return (
      <AgendaCanvas>
        <Alert tone="error">El identificador de la mascota no es válido.</Alert>
      </AgendaCanvas>
    );
  }

  if (petLoading || photosLoading) {
    return (
      <AgendaCanvas>
        <AgendaTop>
          <Skeleton className="h-5 w-36" />
        </AgendaTop>
        <div className={PANEL}>
          <Skeleton className="h-8 w-64" />
          <div className="grid gap-6 rounded-xl border border-cream-300 bg-cream-50 p-6 md:grid-cols-2">
            <Skeleton className="h-80 w-full rounded-lg" />
            <Skeleton className="h-80 w-full rounded-lg" />
          </div>
        </div>
      </AgendaCanvas>
    );
  }

  const error = petError ?? photosError;
  if (error) {
    return (
      <AgendaCanvas>
        <AgendaTop>
          <BackLink href="/feed">Volver a mis mascotas</BackLink>
        </AgendaTop>
        <div className={PANEL}>
          <h1 className={`font-display text-[32px] font-semibold leading-tight ${pageText.title}`}>
            Álbum de fotos
          </h1>
          <div className="grid gap-6 rounded-xl border border-cream-300 bg-cream-50 p-8 text-navy-900 shadow-card md:grid-cols-2">
            <div className="flex min-h-[260px] items-center justify-center rounded-lg bg-white p-6">
              <Image
                src="/pets/album-error-cat.svg"
                alt="No pudimos cargar el álbum"
                width={160}
                height={141}
                loading="eager"
                style={{ width: '160px', height: 'auto' }}
                className="object-contain"
              />
            </div>
            <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-lg bg-white p-6 text-center">
              <p className="font-display text-xl font-medium text-navy-900">
                No pudimos cargar el álbum
              </p>
              <p className="text-sm text-navy-500">{error}</p>
              <Button variant="primary" onClick={() => setReloadToken((v) => v + 1)}>
                Reintentar
              </Button>
            </div>
          </div>
        </div>
      </AgendaCanvas>
    );
  }

  if (!pet) {
    return (
      <AgendaCanvas>
        <Alert tone="info">No encontramos esta mascota.</Alert>
      </AgendaCanvas>
    );
  }

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    // Solo los formatos que el backend acepta (p. ej. HEIC se rechaza).
    if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
      setUploadError('Usa una imagen JPG, PNG, WEBP o GIF.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setUploadError('La foto no puede superar los 5 MB.');
      return;
    }

    setUploadError(null);
    const previewUrl = URL.createObjectURL(file);
    const note = description.trim();
    const targetSpread = Math.floor(photos.length / 2);

    setOptimisticUpload({ previewUrl, description: note || undefined });
    setSpreadIndex(targetSpread);

    try {
      const created = await photosService.upload({
        petId: pet.id,
        photo: file,
        ...(note ? { description: note } : {}),
        takenAt: new Date().toISOString(),
      });
      setDescription('');
      setJustUploadedId(created.id);
      setOptimisticUpload(null);
      setReloadToken((v) => v + 1);
      useNotificationsStore.getState().addNotification('success', 'Foto agregada al álbum');
    } catch (err: unknown) {
      setOptimisticUpload(null);
      const msg = err instanceof ApiError ? err.message : 'No se pudo subir la foto.';
      setUploadError(msg);
      useNotificationsStore.getState().addNotification('error', msg);
    }
  };

  const handleDeletePhoto = async (photoId: number) => {
    setDeletingId(photoId);
    try {
      await photosService.delete(photoId);
      useNotificationsStore.getState().addNotification('success', 'Foto eliminada');
      setReloadToken((v) => v + 1);
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'No se pudo eliminar la foto.';
      useNotificationsStore.getState().addNotification('error', msg);
    } finally {
      setDeletingId(null);
    }
  };

  const totalCount = photos.length + (optimisticUpload ? 1 : 0);
  const totalSpreads = Math.max(1, Math.ceil((totalCount + (optimisticUpload ? 0 : 1)) / 2));
  const safeSpread = Math.min(spreadIndex, totalSpreads - 1);

  const uploadSlot = (
    <div className="flex w-full flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-navy-300 bg-cream-50/70 p-6 text-center">
      {uploadError && (
        <div className="w-full text-left">
          <Alert tone="error" onDismiss={() => setUploadError(null)}>
            {uploadError}
          </Alert>
        </div>
      )}

      <div className="space-y-1">
        <p className="font-display text-lg font-medium text-navy-900">Agregar recuerdo</p>
        <p className="text-xs text-navy-500">Imagen JPG, PNG o WEBP de hasta 5 MB</p>
      </div>

      <input
        type="text"
        value={description}
        maxLength={255}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Nota opcional (ej. Paseo en el parque)"
        aria-label="Nota para la foto"
        className="w-full rounded-md border border-navy-100 bg-white px-3 py-2 text-sm text-navy-900 outline-none placeholder:text-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-100"
      />

      <label className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-[transform,background-color] duration-150 ease-[var(--ease-out-strong)] hover:bg-gold-300 active:scale-[0.97] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold-500">
        <span>+ Agregar foto</span>
        <input
          type="file"
          accept={ACCEPTED_PHOTO_TYPES.join(',')}
          disabled={Boolean(optimisticUpload)}
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>
    </div>
  );

  return (
    <AgendaCanvas>
      <AgendaTop>
        <BackLink href={`/pets/${pet.id}`}>Volver al detalle de {pet.name}</BackLink>
      </AgendaTop>

      <div className={PANEL}>
        <header>
          <h1 className={`font-display text-[32px] font-semibold leading-tight ${pageText.title}`}>
            Álbum de {pet.name}
          </h1>
          <p className={`mt-1 text-sm ${pageText.secondary}`}>
            {photos.length} {photos.length === 1 ? 'foto' : 'fotos'} · Página {safeSpread + 1} de {totalSpreads}
          </p>
        </header>

        <AlbumBook
          petName={pet.name}
          photos={photos}
          optimisticUpload={optimisticUpload}
          justUploadedId={justUploadedId}
          spreadIndex={safeSpread}
          onPrevSpread={() => setSpreadIndex((p) => Math.max(0, p - 1))}
          onNextSpread={() => setSpreadIndex((p) => Math.min(totalSpreads - 1, p + 1))}
          onSelectSpread={setSpreadIndex}
          canPrev={safeSpread > 0}
          canNext={safeSpread < totalSpreads - 1}
          totalSpreads={totalSpreads}
          uploadSlot={!optimisticUpload ? uploadSlot : undefined}
          onDeletePhoto={handleDeletePhoto}
          deletingId={deletingId}
        />
      </div>
    </AgendaCanvas>
  );
}
