export type AppStage = 'auth' | 'onboarding' | 'app';

export type AccountType = 'bank' | 'tabung' | 'wallet' | 'investment';

export interface BankAccount {
  id: string;
  type: 'bank';
  name: string;
  balance: number;
  bankName: string;
  last4Digits: string;
  color: string;
}

export interface TabungAccount {
  id: string;
  type: 'tabung';
  name: string;
  balance: number;
  target: number;
  fromDate: string;
  toDate: string;
  icon: string;
  color: string;
}

export interface WalletAccount {
  id: string;
  type: 'wallet';
  name: string;
  balance: number;
  color: string;
}

export type Account = BankAccount | TabungAccount | WalletAccount;

export type TransactionType = 'expense' | 'income' | 'transfer';

export interface Transaction {
  id: string;
  type: TransactionType;
  name: string;
  amount: number;
  category: string;
  accountId: string;
  toAccountId?: string;
  date: string;
  recurring?: RecurringRule;
  note?: string;
  receiptUrl?: string;
}

export interface RecurringRule {
  id: string;
  frequency: 'weekly' | 'monthly' | 'yearly';
  startDate: string;
  endDate?: string;
  reminder: boolean;
}

export interface Asset {
  id: string;
  name: string;
  currentValue: number;
  monthlyIncome: number;
  interestRate?: number;
}

export interface Liability {
  id: string;
  name: string;
  amountOwed: number;
  monthlyPayment: number;
  interestRate: number;
}
