import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import type { User } from '@/types/auth';

type SessionState = {
    token: string | null;
    user: User | null;
    hasHydrated: boolean;
    setSession: (token: string, user: User) => void;
    clearSession: () => void;
    setHasHydrated: (value: boolean) => void;
};

export const useSessionStore = create<SessionState>()(
    devtools(
    persist(
        (set) => ({
        token: null,
        user: null,
        hasHydrated: false,
        setSession: (token, user) => set({ token, user }, false, 'session/setSession'),
        clearSession: () => set({ token: null, user: null }, false, 'session/clear'),
        setHasHydrated: (value) => set({ hasHydrated: value }, false, 'session/hydrated'),
        }),
        {
        name: 'auth_token',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ token: state.token, user: state.user }),
        skipHydration: true,
        onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
        },
    ),
    ),
);