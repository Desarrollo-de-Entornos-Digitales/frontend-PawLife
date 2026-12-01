'use client';

import { useEffect, useState } from 'react';

/**
 * Retrasa un valor. Lo usamos en el buscador del feed para no disparar
 * una petición por cada tecla: espera a que la persona deje de escribir.
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
