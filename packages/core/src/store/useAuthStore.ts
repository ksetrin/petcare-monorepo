import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { persist, createJSONStorage } from 'zustand/middleware';
import { loginApi, User } from '../api/auth';

export interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;

    actions: {
        login: (email: string, pass: string) => Promise<void>;
        logout: () => void;
        clearError: () => void;
    };
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLoading: false,
            error: null,

            actions: {
                login: async (email, pass) => {
                    set({ isLoading: true, error: null });
                    try {
                        const user = await loginApi(email, pass);
                        set({ user, isLoading: false });
                    } catch (err: unknown) {
                        const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка';
                        set({ error: errorMessage, isLoading: false });
                    }
                },
                logout: () => set({ user: null }),
                clearError: () => set({ error: null })
            }
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ user: state.user }),
        }
    )
);

export const useAuth = () => useAuthStore(
    useShallow((state) => ({
        user: state.user,
        isLoading: state.isLoading,
        error: state.error,
    }))
);

export const useAuthActions = () => useAuthStore((state) => state.actions);
