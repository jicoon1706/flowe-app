import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppStage } from '../types';

interface AuthState {
  stage: AppStage;
  isAuthenticated: boolean;
  pin: string | null;
  fingerprintEnabled: boolean;
  name: string | null;
  setStage: (stage: AppStage) => void;
  setPin: (pin: string) => void;
  setFingerprintEnabled: (enabled: boolean) => void;
  setName: (name: string) => void;
  login: () => void;
  logout: () => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      stage: 'auth',
      isAuthenticated: false,
      pin: null,
      fingerprintEnabled: false,
      name: null,

      setStage: (stage) => set({ stage }),

      setPin: (pin) => set({ pin }),

      setFingerprintEnabled: (fingerprintEnabled) => set({ fingerprintEnabled }),

      setName: (name) => set({ name }),

      login: () => set({ isAuthenticated: true, stage: 'app' }),

      logout: () => set({ isAuthenticated: false, stage: 'auth' }),

      reset: () => set({
        stage: 'auth',
        isAuthenticated: false,
        pin: null,
        fingerprintEnabled: false,
        name: null,
      }),
    }),
    {
      name: 'flowe-auth-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        stage: state.stage,
        pin: state.pin,
        fingerprintEnabled: state.fingerprintEnabled,
        name: state.name,
      }),
    }
  )
);
