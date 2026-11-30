import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

type SessionState = {
    token: string | null;
    hasHydrated: boolean;
    setToken: (token: string) => void;
    clearSession: () => void;
    setHasHydrated: (value: boolean) => void;
};

export const useSessionStore = create<SessionState>()(
    devtools(
    persist(
        (set) => ({
        token: null,
        hasHydrated: false,
        setToken: (token) => set({ token }, false, 'session/setToken'),
        clearSession: () => set({ token: null }, false, 'session/clear'),
        setHasHydrated: (value) => set({ hasHydrated: value }, false, 'session/hydrated'),
        }),
        {
        name: 'auth_token',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ token: state.token }),
        skipHydration: true,
        onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
        },
    ),
    ),
);
