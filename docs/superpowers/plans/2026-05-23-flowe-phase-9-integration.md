# Flowe Phase 9: Final Integration Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement.

**Goal:** Final integration — mock data seeding, FAB modal connection, remaining navigation wiring

**Tech Stack:** Zustand, React Navigation Stack

---

## Task 1: Create Mock Data Seeder

**Files:** `src/utils/mockData.ts` (create)

```typescript
import { useAccountStore, useTransactionStore } from '../stores';
import type { BankAccount, WalletAccount, TabungAccount, Transaction } from '../types';

export function seedMockData() {
  const accountStore = useAccountStore.getState();
  const transactionStore = useTransactionStore.getState();

  // Clear existing
  accountStore.clearAccounts();
  transactionStore.clearTransactions();

  // Create accounts
  const maybank: BankAccount = {
    id: 'acc_maybank_001',
    type: 'bank',
    name: 'Maybank',
    balance: 5432.50,
    last4Digits: '4521',
    color: '#C5FF00',
  };

  const grab: WalletAccount = {
    id: 'acc_grab_001',
    type: 'wallet',
    name: 'GrabPay',
    balance: 127.30,
    color: '#00AA13',
  };

  const tabungRaya: TabungAccount = {
    id: 'tabung_raya_001',
    type: 'tabung',
    name: 'Tabung Raya',
    target: 500,
    balance: 320,
    fromDate: '2026-01-01',
    toDate: '2026-06-01',
    icon: 'piggy',
    color: '#C5FF00',
  };

  const tabungHoliday: TabungAccount = {
    id: 'tabung_holiday_001',
    type: 'tabung',
    name: 'Holiday Fund',
    target: 3000,
    balance: 850,
    fromDate: '2026-03-01',
    toDate: '2026-12-31',
    icon: 'palm',
    color: '#00d4ff',
  };

  accountStore.addAccount(maybank);
  accountStore.addAccount(grab);
  accountStore.addAccount(tabungRaya);
  accountStore.addAccount(tabungHoliday);

  // Create transactions
  const transactions: Transaction[] = [
    { id: 'txn_001', type: 'income', name: 'Salary', amount: 4500, category: 'Salary', accountId: 'acc_maybank_001', date: '2026-05-15' },
    { id: 'txn_002', type: 'expense', name: 'Gorilla Mind', amount: 89, category: 'Shopping', accountId: 'acc_maybank_001', date: '2026-05-20' },
    { id: 'txn_003', type: 'expense', name: 'Mee Supadam', amount: 8.50, category: 'Food', accountId: 'acc_maybank_001', date: '2026-05-21' },
    { id: 'txn_004', type: 'expense', name: 'Grab to Office', amount: 24.50, category: 'Transport', accountId: 'acc_maybank_001', date: '2026-05-21' },
    { id: 'txn_005', type: 'expense', name: 'Netflix', amount: 55.90, category: 'Entertainment', accountId: 'acc_maybank_001', date: '2026-05-20' },
    { id: 'txn_006', type: 'expense', name: 'TNB Bill', amount: 145.80, category: 'Bills', accountId: 'acc_maybank_001', date: '2026-05-18' },
    { id: 'txn_007', type: 'expense', name: 'Petrol', amount: 60, category: 'Transport', accountId: 'acc_maybank_001', date: '2026-05-17' },
    { id: 'txn_008', type: 'transfer', name: 'Top Up Tabung Raya', amount: 100, category: 'Transfer', accountId: 'acc_maybank_001', toAccountId: 'tabung_raya_001', date: '2026-05-16' },
  ];

  transactions.forEach(t => transactionStore.addTransaction(t));
}
```

---

## Task 2: Call seedMockData on First Launch

**Files:** `src/app/_layout.tsx` (update)

Add call to seedMockData when stage is 'app' and accounts are empty.

---

## Task 3: Update AccountCards to Navigate

**Files:** `src/components/home/AccountCards.tsx` (update)

Wire up onSelectAccount and onSelectTabung to navigation.

---

## Task 4: Add AddTransaction Modal Trigger

**Files:** Need to integrate with FAB. The AddTransaction modal should open from:
- FAB button
- Home quick action
- Calendar day tap

For now, the modal trigger can be a simple modal state. Full modal implementation is a later task.

---

## Task 5: Wire Up Home Screen Navigation

**Files:** `src/app/(main)/index.tsx` (update)

Add navigation props to handle account/tabung selection.

---

## Task 6: Verify Build

```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

---

## Summary

After Phase 9:
- Mock data seeded on first launch
- All screen navigation properly wired
- Ready for Phase 10: Backend integration (Supabase)

**Next phase:** Phase 10 - Backend integration (Supabase) or Phase 11 - Testing & polish