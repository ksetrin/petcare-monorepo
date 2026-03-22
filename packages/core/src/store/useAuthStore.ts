import { create } from 'zustand';
import { loginApi, User } from '../api/auth';

interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;

    login: (email: string, pass: string) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isLoading: false,
    error: null,

    login: async (email, pass) => {
        set({ isLoading: true, error: null });
        try {
            const user = await loginApi(email, pass);
            set({ user, isLoading: false });
        } catch (err: any) {
            set({ error: err.message, isLoading: false });
        }
    },

    logout: () => set({ user: null }),
    clearError: () => set({ error: null })
}));
