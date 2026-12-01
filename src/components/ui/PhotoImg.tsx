'use client';

import { useState, type ReactNode } from 'react';

interface PhotoImgProps {
  src?: string | null;
  alt: string;
  className?: string;
  /** Lo que se muestra si no hay foto o si el archivo no carga. */
  fallback: ReactNode;
}

/** Foto subida por el usuario, con reemplazo para no mostrar la imagen rota. */
export function PhotoImg({ src, alt, className, fallback }: PhotoImgProps) {
  // Se guarda la URL que falló: si cambia la foto, se vuelve a intentar.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) return <>{fallback}</>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} onError={() => setFailedSrc(src)} />
  );
}
