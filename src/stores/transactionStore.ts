import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Transaction } from '../types';

interface TransactionState {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  removeTransaction: (id: string) => void;
  clearTransactions: () => void;
  getTransactionsByAccount: (accountId: string) => Transaction[];
  getTransactionsByDate: (date: string) => Transaction[];
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      transactions: [],

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [transaction, ...state.transactions],
        })),

      removeTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      clearTransactions: () => set({ transactions: [] }),

      getTransactionsByAccount: (accountId) =>
        get().transactions.filter(
          (t) => t.accountId === accountId || t.toAccountId === accountId
        ),

      getTransactionsByDate: (date) =>
        get().transactions.filter((t) => t.date.startsWith(date)),
    }),
    {
      name: 'flowe-transaction-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
