import { create } from 'zustand';

export type UserRole = 'employee' | 'manager' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company: string;
  role: UserRole;
  avatarUrl?: string;
  department?: string;
}

interface AuthState {
  user: UserProfile | null;
  accessToken: string | null;
  refreshToken: string | null;
  isOnboardingComplete: boolean;
  setCredentials: (payload: {
    user: UserProfile;
    accessToken: string;
    refreshToken: string;
  }) => void;
  completeOnboarding: () => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isOnboardingComplete: false,
  setCredentials: ({ user, accessToken, refreshToken }) =>
    set({ user, accessToken, refreshToken }),
  completeOnboarding: () => set({ isOnboardingComplete: true }),
  clearSession: () =>
    set((state) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isOnboardingComplete: state.isOnboardingComplete,
    })),
}));
