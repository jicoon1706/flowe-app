import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Account, BankAccount, TabungAccount, WalletAccount } from '../types';

interface AccountState {
  accounts: Account[];
  addAccount: (account: Account) => void;
  removeAccount: (id: string) => void;
  clearAccounts: () => void;
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      accounts: [],

      addAccount: (account) =>
        set((state) => ({
          accounts: [...state.accounts, account],
        })),

      removeAccount: (id) =>
        set((state) => ({
          accounts: state.accounts.filter((a) => a.id !== id),
        })),

      clearAccounts: () => set({ accounts: [] }),
    }),
    {
      name: 'flowe-account-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);