import { create } from 'zustand';

interface UIState {
  isLoading: boolean;
  errorMessage: string | null;
  setLoading: (value: boolean) => void;
  setError: (message: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  errorMessage: null,
  setLoading: (value) => set({ isLoading: value }),
  setError: (message) => set({ errorMessage: message }),
}));
