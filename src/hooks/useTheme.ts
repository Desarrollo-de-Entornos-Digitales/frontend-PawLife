'use client';

import { useSyncExternalStore } from 'react';
import { toggleThemeAction } from '@/lib/actions/theme';

/** Avisa cada vez que cambia la clase de <html>, venga el cambio de donde venga. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains('dark');
const getServerSnapshot = () => false;

/**
 * Tema claro u oscuro. La clase `dark` de <html> es la única fuente de verdad,
 * así todos los botones de tema muestran siempre lo mismo.
 */
export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    // Primero se pinta en pantalla y después se guarda la cookie en el servidor.
    document.documentElement.classList.toggle('dark');
    void toggleThemeAction();
  };

  return { isDark, toggleTheme };
}
