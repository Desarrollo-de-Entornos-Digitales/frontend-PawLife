'use client';

import { useEffect } from 'react';
import { useSessionStore } from '@/store/session.store';

/**
 * Restaura la sesión guardada una sola vez, ya en el navegador.
 * Hace falta porque el store usa skipHydration: true (en el servidor no
 * existe localStorage). No pinta nada.
 */
export function SessionHydrator() {
    useEffect(() => {
        void useSessionStore.persist.rehydrate();
    }, []);

    return null;
}
