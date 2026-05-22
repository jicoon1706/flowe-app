# Flowe Phase 3: Onboarding Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete onboarding flow — name input and account creation (Bank, Tabung, Wallet)

**Architecture:** Stack-based onboarding screens with React Navigation. Account creation uses forms with validation. Zustand store manages accounts with AsyncStorage persistence.

**Tech Stack:** React Native Reanimated, Zustand with AsyncStorage, React Navigation Stack

---

## File Structure

```
src/
├── app/onboarding/
│   ├── _layout.tsx           # Onboarding stack navigator
│   ├── index.tsx              # Name input screen
│   ├── accounts.tsx           # Account setup screen
│   └── done.tsx               # Success celebration screen
├── components/onboarding/
│   ├── AccountTypeSelector.tsx  # Bank/Tabung/Wallet chip selector
│   ├── BankForm.tsx            # Bank account form
│   ├── TabungForm.tsx          # Tabung goal form
│   ├── WalletForm.tsx          # Wallet form
│   └── AccountChip.tsx         # Added account chip display
├── stores/
│   └── accountStore.ts         # Account store with AsyncStorage
└── types/
    └── index.ts               # Updated with account types
```

---

## Task 1: Create Account Store

**Files:** `src/stores/accountStore.ts` (create), `src/stores/index.ts` (update)

- [ ] **Step 1: Create account store with AsyncStorage persistence**

Create `C:\Users\jicoo\FloweApp\src\stores\accountStore.ts`:
```typescript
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
```

- [ ] **Step 2: Update stores index**

Update `C:\Users\jicoo\FloweApp\src\stores\index.ts`:
```typescript
export { useAuthStore } from './authStore';
export { useAccountStore } from './accountStore';
```

---

## Task 2: Create Onboarding Components

**Files:** `src/components/onboarding/AccountTypeSelector.tsx`, `src/components/onboarding/BankForm.tsx`, `src/components/onboarding/TabungForm.tsx`, `src/components/onboarding/WalletForm.tsx`, `src/components/onboarding/AccountChip.tsx`, `src/components/onboarding/index.ts`

- [ ] **Step 1: Create AccountTypeSelector component**

Create `C:\Users\jicoo\FloweApp\src\components\onboarding\AccountTypeSelector.tsx`:
```typescript
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme';

type AccountType = 'bank' | 'tabung' | 'wallet';

interface AccountTypeSelectorProps {
  selected: AccountType | null;
  onSelect: (type: AccountType) => void;
}

const accountTypes: { id: AccountType; label: string; icon: string }[] = [
  { id: 'bank', label: 'Bank', icon: '🏦' },
  { id: 'tabung', label: 'Tabung', icon: '🐷' },
  { id: 'wallet', label: 'Wallet', icon: '👛' },
];

export function AccountTypeSelector({ selected, onSelect }: AccountTypeSelectorProps) {
  return (
    <View style={styles.container}>
      {accountTypes.map((type) => (
        <Pressable
          key={type.id}
          onPress={() => onSelect(type.id)}
          style={[
            styles.chip,
            selected === type.id && styles.chipSelected,
          ]}
        >
          <Text style={styles.chipIcon}>{type.icon}</Text>
          <Text
            style={[
              styles.chipLabel,
              selected === type.id && styles.chipLabelSelected,
            ]}
          >
            {type.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '20',
  },
  chipIcon: {
    fontSize: 20,
  },
  chipLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.foreground,
  },
  chipLabelSelected: {
    color: colors.primary,
  },
});
```

- [ ] **Step 2: Create BankForm component**

Create `C:\Users\jicoo\FloweApp\src\components\onboarding\BankForm.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Input, Button } from '../../common';
import { colors } from '../../theme';

interface BankFormProps {
  onSubmit: (data: { bankName: string; last4Digits: string; openingBalance: string }) => void;
  onCancel: () => void;
}

const BANKS = [
  { id: 'maybank', name: 'Maybank', color: '#C5FF00' },
  { id: 'cimb', name: 'CIMB', color: '#ff4444' },
  { id: 'public', name: 'Public Bank', color: '#00d4ff' },
  { id: 'rhb', name: 'RHB', color: '#6bcf7f' },
  { id: 'hongleong', name: 'Hong Leong', color: '#ffd93d' },
  { id: 'amb', name: 'AmBank', color: '#ff9f43' },
  { id: 'uob', name: 'UOB', color: '#a55eea' },
  { id: 'citi', name: 'Citibank', color: '#8854d0' },
  { id: 'hsbc', name: 'HSBC', color: '#00a3e0' },
  { id: 'scb', name: 'Standard Chartered', color: '#1e90ff' },
  { id: 'ocbc', name: 'OCBC', color: '#ff6347' },
  { id: 'bsn', name: 'BSN', color: '#32cd32' },
  { id: 'other', name: 'Other Bank', color: '#808080' },
];

export function BankForm({ onSubmit, onCancel }: BankFormProps) {
  const [bankName, setBankName] = useState('');
  const [last4, setLast4] = useState('');
  const [balance, setBalance] = useState('');
  const [showBankList, setShowBankList] = useState(false);

  const handleSubmit = () => {
    if (!bankName || !last4 || !balance) return;
    onSubmit({ bankName, last4Digits: last4, openingBalance: balance });
  };

  const selectedBank = BANKS.find((b) => b.id === bankName);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Bank Account</Text>

      <Pressable
        onPress={() => setShowBankList(!showBankList)}
        style={styles.selectButton}
      >
        <Text style={styles.selectButtonText}>
          {selectedBank ? selectedBank.name : 'Select Bank'}
        </Text>
      </Pressable>

      {showBankList && (
        <View style={styles.bankList}>
          {BANKS.map((bank) => (
            <Pressable
              key={bank.id}
              onPress={() => {
                setBankName(bank.id);
                setShowBankList(false);
              }}
              style={styles.bankItem}
            >
              <View style={[styles.bankDot, { backgroundColor: bank.color }]} />
              <Text style={styles.bankName}>{bank.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Input
        label="Last 4 digits of account"
        value={last4}
        onChangeText={setLast4}
        placeholder="1234"
        keyboardType="numeric"
        maxLength={4}
      />

      <Input
        label="Opening Balance (RM)"
        value={balance}
        onChangeText={setBalance}
        placeholder="0.00"
        keyboardType="numeric"
      />

      <View style={styles.buttons}>
        <Button title="Cancel" onPress={onCancel} variant="tertiary" />
        <Button
          title="Add Account"
          onPress={handleSubmit}
          disabled={!bankName || !last4 || !balance}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 16,
  },
  selectButton: {
    backgroundColor: colors.input,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  selectButtonText: {
    fontSize: 16,
    color: colors.foreground,
  },
  bankList: {
    maxHeight: 200,
    marginBottom: 16,
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  bankDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  bankName: {
    fontSize: 14,
    color: colors.foreground,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
});
```

- [ ] **Step 3: Create TabungForm component**

Create `C:\Users\jicoo\FloweApp\src\components\onboarding\TabungForm.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Input, Button } from '../../common';
import { colors } from '../../theme';
import { TABUNG_ICONS, TABUNG_COLORS } from '../../utils/constants';

interface TabungFormProps {
  onSubmit: (data: { name: string; target: string; icon: string; color: string }) => void;
  onCancel: () => void;
}

export function TabungForm({ onSubmit, onCancel }: TabungFormProps) {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(TABUNG_ICONS[0]);
  const [selectedColor, setSelectedColor] = useState(TABUNG_COLORS[0]);

  const handleSubmit = () => {
    if (!name || !target) return;
    onSubmit({ name, target, icon: selectedIcon, color: selectedColor });
  };

  const iconMap: Record<string, string> = {
    piggy: '🐷',
    coin: '🪙',
    home: '🏠',
    gift: '🎁',
    car: '🚗',
    rocket: '🚀',
    palm: '🌴',
    building: '🏢',
    train: '🚂',
    target: '🎯',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Tabung Goal</Text>

      <Input
        label="Tabung Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g., Holiday Fund"
      />

      <Input
        label="Target Amount (RM)"
        value={target}
        onChangeText={setTarget}
        placeholder="500"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Select Icon</Text>
      <View style={styles.iconGrid}>
        {TABUNG_ICONS.map((icon) => (
          <Pressable
            key={icon}
            onPress={() => setSelectedIcon(icon)}
            style={[
              styles.iconButton,
              selectedIcon === icon && styles.iconButtonSelected,
            ]}
          >
            <Text style={styles.iconEmoji}>{iconMap[icon]}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Select Color</Text>
      <View style={styles.colorGrid}>
        {TABUNG_COLORS.map((color) => (
          <Pressable
            key={color}
            onPress={() => setSelectedColor(color)}
            style={[
              styles.colorButton,
              { backgroundColor: color },
              selectedColor === color && styles.colorButtonSelected,
            ]}
          />
        ))}
      </View>

      <View style={styles.buttons}>
        <Button title="Cancel" onPress={onCancel} variant="tertiary" />
        <Button
          title="Add Account"
          onPress={handleSubmit}
          disabled={!name || !target}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: 8,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.input,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  iconEmoji: {
    fontSize: 24,
  },
  colorGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  colorButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorButtonSelected: {
    borderWidth: 3,
    borderColor: colors.foreground,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
});
```

- [ ] **Step 4: Create WalletForm component**

Create `C:\Users\jicoo\FloweApp\src\components\onboarding\WalletForm.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Input, Button } from '../../common';
import { colors } from '../../theme';

interface WalletFormProps {
  onSubmit: (data: { name: string; openingBalance: string }) => void;
  onCancel: () => void;
}

export function WalletForm({ onSubmit, onCancel }: WalletFormProps) {
  const [name, setName] = useState('');
  const [balance, setBalance] = useState('');

  const handleSubmit = () => {
    if (!name || !balance) return;
    onSubmit({ name, openingBalance: balance });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Wallet</Text>

      <Input
        label="Wallet Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g., Cash Wallet"
      />

      <Input
        label="Opening Balance (RM)"
        value={balance}
        onChangeText={setBalance}
        placeholder="0.00"
        keyboardType="numeric"
      />

      <View style={styles.buttons}>
        <Button title="Cancel" onPress={onCancel} variant="tertiary" />
        <Button
          title="Add Account"
          onPress={handleSubmit}
          disabled={!name || !balance}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 16,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
});
```

- [ ] **Step 5: Create AccountChip component**

Create `C:\Users\jicoo\FloweApp\src\components\onboarding\AccountChip.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../theme';
import type { Account } from '../../types';

interface AccountChipProps {
  account: Account;
  onRemove: () => void;
}

export function AccountChip({ account, onRemove }: AccountChipProps) {
  const iconMap: Record<string, string> = {
    piggy: '🐷',
    coin: '🪙',
    home: '🏠',
    gift: '🎁',
    car: '🚗',
    rocket: '🚀',
    palm: '🌴',
    building: '🏢',
    train: '🚂',
    target: '🎯',
  };

  const getBalanceText = () => {
    if (account.type === 'tabung') {
      return `RM ${account.balance.toFixed(0)} / ${account.target.toFixed(0)}`;
    }
    return `RM ${account.balance.toFixed(2)}`;
  };

  const getTypeLabel = () => {
    switch (account.type) {
      case 'bank':
        return 'Bank';
      case 'tabung':
        return 'Tabung';
      case 'wallet':
        return 'Wallet';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {account.type === 'tabung' ? (
          <Text style={styles.icon}>{iconMap[account.icon] || '🐷'}</Text>
        ) : account.type === 'bank' ? (
          <Text style={styles.icon}>🏦</Text>
        ) : (
          <Text style={styles.icon}>👛</Text>
        )}
        <View>
          <Text style={styles.name}>{account.name}</Text>
          <Text style={styles.balance}>{getBalanceText()}</Text>
        </View>
      </View>
      <View style={[styles.badge, { backgroundColor: account.color + '30' }]}>
        <Text style={[styles.badgeText, { color: account.color }]}>{getTypeLabel()}</Text>
      </View>
      <Pressable onPress={onRemove} style={styles.removeButton}>
        <Text style={styles.removeText}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 28,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
  },
  balance: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  removeButton: {
    padding: 4,
  },
  removeText: {
    fontSize: 16,
    color: colors.mutedForeground,
  },
});
```

- [ ] **Step 6: Create components index**

Create `C:\Users\jicoo\FloweApp\src\components\onboarding\index.ts`:
```typescript
export { AccountTypeSelector } from './AccountTypeSelector';
export { BankForm } from './BankForm';
export { TabungForm } from './TabungForm';
export { WalletForm } from './WalletForm';
export { AccountChip } from './AccountChip';
```

---

## Task 3: Build Onboarding Screens

**Files:** `src/app/onboarding/index.tsx`, `src/app/onboarding/accounts.tsx`, `src/app/onboarding/done.tsx`

- [ ] **Step 1: Create Name input screen (src/app/onboarding/index.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\onboarding\index.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Input, Button } from '../../components/common';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

type OnboardingStackParamList = {
  Name: undefined;
  Accounts: undefined;
  Done: undefined;
};

export default function NameScreen() {
  const navigation = useNavigation<StackNavigationProp<OnboardingStackParamList, 'Name'>>();
  const setName = useAuthStore((s) => s.setName);
  const setStage = useAuthStore((s) => s.setStage);
  const [name, setNameValue] = useState('');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    setName(name.trim());
    setStage('onboarding');
    navigation.navigate('Accounts');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>👋</Text>
        </View>

        <Text style={styles.title}>What should we call you?</Text>

        <Input
          value={name}
          onChangeText={(text) => {
            setNameValue(text);
            setError('');
          }}
          placeholder="Your name"
          error={error}
          maxLength={30}
        />

        <Text style={styles.privacy}>
          This is stored on your device and in Supabase
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Next"
          onPress={handleNext}
          disabled={!name.trim()}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 32,
  },
  privacy: {
    fontSize: 12,
    color: colors.mutedForeground,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
});
```

- [ ] **Step 2: Create Accounts setup screen (src/app/onboarding/accounts.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\onboarding\accounts.tsx`:
```typescript
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import {
  AccountTypeSelector,
  BankForm,
  TabungForm,
  WalletForm,
  AccountChip,
} from '../../components/onboarding';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';
import type { Account, BankAccount, TabungAccount, WalletAccount } from '../../types';

type OnboardingStackParamList = {
  Name: undefined;
  Accounts: undefined;
  Done: undefined;
};

type AccountFormType = 'bank' | 'tabung' | 'wallet' | null;

export default function AccountsScreen() {
  const navigation = useNavigation<StackNavigationProp<OnboardingStackParamList, 'Accounts'>>();
  const accounts = useAccountStore((s) => s.accounts);
  const addAccount = useAccountStore((s) => s.addAccount);
  const removeAccount = useAccountStore((s) => s.removeAccount);

  const [selectedType, setSelectedType] = useState<AccountFormType>(null);
  const [showForm, setShowForm] = useState(false);

  const handleTypeSelect = (type: 'bank' | 'tabung' | 'wallet') => {
    setSelectedType(type);
    setShowForm(true);
  };

  const handleAddBank = (data: { bankName: string; last4Digits: string; openingBalance: string }) => {
    const bankColors: Record<string, string> = {
      maybank: '#C5FF00',
      cimb: '#ff4444',
      public: '#00d4ff',
      rhb: '#6bcf7f',
      hongleong: '#ffd93d',
      amb: '#ff9f43',
      uob: '#a55eea',
      citi: '#8854d0',
      hsbc: '#00a3e0',
      scb: '#1e90ff',
      ocbc: '#ff6347',
      bsn: '#32cd32',
      other: '#808080',
    };

    const newAccount: BankAccount = {
      id: `bank_${Date.now()}`,
      type: 'bank',
      name: data.bankName,
      bankName: data.bankName,
      last4Digits: data.last4Digits,
      balance: parseFloat(data.openingBalance),
      color: bankColors[data.bankName] || '#C5FF00',
    };
    addAccount(newAccount);
    setShowForm(false);
    setSelectedType(null);
  };

  const handleAddTabung = (data: { name: string; target: string; icon: string; color: string }) => {
    const newAccount: TabungAccount = {
      id: `tabung_${Date.now()}`,
      type: 'tabung',
      name: data.name,
      target: parseFloat(data.target),
      balance: 0,
      fromDate: new Date().toISOString().split('T')[0],
      toDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      icon: data.icon,
      color: data.color,
    };
    addAccount(newAccount);
    setShowForm(false);
    setSelectedType(null);
  };

  const handleAddWallet = (data: { name: string; openingBalance: string }) => {
    const newAccount: WalletAccount = {
      id: `wallet_${Date.now()}`,
      type: 'wallet',
      name: data.name,
      balance: parseFloat(data.openingBalance),
      color: '#C5FF00',
    };
    addAccount(newAccount);
    setShowForm(false);
    setSelectedType(null);
  };

  const handleDone = () => {
    navigation.navigate('Done');
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedType(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Set Up Your Accounts</Text>
        {!showForm && (
          <Text style={styles.subtitle}>Choose account types to add</Text>
        )}
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {!showForm ? (
          <>
            <AccountTypeSelector
              selected={selectedType}
              onSelect={handleTypeSelect}
            />

            {accounts.length > 0 && (
              <View style={styles.accountsList}>
                <Text style={styles.sectionTitle}>Added Accounts</Text>
                {accounts.map((account) => (
                  <AccountChip
                    key={account.id}
                    account={account}
                    onRemove={() => removeAccount(account.id)}
                  />
                ))}
              </View>
            )}

            {accounts.length === 0 && (
              <Text style={styles.emptyText}>
                No accounts added yet. Select a type above to add one.
              </Text>
            )}
          </>
        ) : (
          <View>
            {selectedType === 'bank' && (
              <BankForm onSubmit={handleAddBank} onCancel={handleCancel} />
            )}
            {selectedType === 'tabung' && (
              <TabungForm onSubmit={handleAddTabung} onCancel={handleCancel} />
            )}
            {selectedType === 'wallet' && (
              <WalletForm onSubmit={handleAddWallet} onCancel={handleCancel} />
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {accounts.length > 0 && !showForm && (
          <Button
            title="Add Another Account"
            onPress={() => {}}
            variant="secondary"
            fullWidth
          />
        )}
        {accounts.length > 0 ? (
          <Button title="Done, Let's Go!" onPress={handleDone} fullWidth />
        ) : (
          <Button
            title="Skip for now"
            onPress={handleDone}
            variant="tertiary"
            fullWidth
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
  accountsList: {
    marginTop: 32,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.mutedForeground,
    marginBottom: 8,
  },
  emptyText: {
    marginTop: 32,
    textAlign: 'center',
    color: colors.mutedForeground,
    fontSize: 14,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
    gap: 12,
  },
});
```

- [ ] **Step 3: Create Done celebration screen (src/app/onboarding/done.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\onboarding\done.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

export default function DoneScreen() {
  const login = useAuthStore((s) => s.login);
  const name = useAuthStore((s) => s.name);

  const scale = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    textOpacity.value = withDelay(300, withSpring(1));
  }, []);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  const handleContinue = () => {
    login();
  };

  // Auto-advance after 1800ms
  useEffect(() => {
    const timer = setTimeout(() => {
      login();
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View style={[styles.iconContainer, iconStyle]}>
          <View style={styles.iconCircle}>
            <Text style={styles.celebrationEmoji}>🎉</Text>
          </View>
        </Animated.View>

        <Animated.View style={textStyle}>
          <Text style={styles.title}>Welcome aboard, {name}!</Text>
        </Animated.View>

        <Animated.View style={[styles.card, textStyle]}>
          <Text style={styles.cardTitle}>What's next?</Text>
          <View style={styles.tips}>
            <View style={styles.tip}>
              <Text style={styles.tipIcon}>💸</Text>
              <Text style={styles.tipText}>Add your first transaction</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipIcon}>📊</Text>
              <Text style={styles.tipText}>Check your Cash Flow</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipIcon}>📚</Text>
              <Text style={styles.tipText}>Learn Rich Dad lessons</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Start Using Flowe"
          onPress={handleContinue}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 16,
  },
  celebrationEmoji: {
    fontSize: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: 32,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    width: '100%',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 16,
  },
  tips: {
    gap: 12,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tipIcon: {
    fontSize: 20,
  },
  tipText: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
});
```

---

## Task 4: Create Onboarding Stack Navigator

**Files:** `src/app/onboarding/_layout.tsx` (create)

- [ ] **Step 1: Create onboarding stack navigator**

Create `C:\Users\jicoo\FloweApp\src\app\onboarding\_layout.tsx`:
```typescript
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../../theme';

import NameScreen from './index';
import AccountsScreen from './accounts';
import DoneScreen from './done';

export type OnboardingStackParamList = {
  Name: undefined;
  Accounts: undefined;
  Done: undefined;
};

const Stack = createStackNavigator<OnboardingStackParamList>();

export default function OnboardingLayout() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Name" component={NameScreen} />
      <Stack.Screen name="Accounts" component={AccountsScreen} />
      <Stack.Screen name="Done" component={DoneScreen} />
    </Stack.Navigator>
  );
}
```

---

## Task 5: Update Main Layout to Use Onboarding

**Files:** `src/app/_layout.tsx` (modify)

- [ ] **Step 1: Update main layout to import OnboardingLayout**

Modify the import and replace the placeholder:
```typescript
// Add this import
import OnboardingLayout from './onboarding/_layout';

// Replace OnboardingPlaceholder in OnboardingStack with OnboardingLayout
function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingLayout} />
    </Stack.Navigator>
  );
}
```

---

## Task 6: Verify Onboarding Flow

- [ ] **Step 1: Run TypeScript check**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

- [ ] **Step 2: Verify navigation works**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx expo start
```

Expected: Metro bundler starts, onboarding screens are navigable

---

## Commit

- [ ] **Step: Commit Phase 3 work**

Run:
```bash
cd C:\Users\jicoo\FloweApp && git add -A && git commit -m "feat: Phase 3 - Onboarding flow

- Create account store with AsyncStorage persistence
- Build onboarding components: AccountTypeSelector, BankForm, TabungForm, WalletForm, AccountChip
- Build onboarding screens: Name, Accounts, Done
- Create onboarding stack navigator
- Integrate with auth store stage transition

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Summary

After Phase 3:
- Complete onboarding flow working
- Name input → Account setup → Done celebration
- Account creation for Bank, Tabung, Wallet types
- Account store persists accounts to AsyncStorage

**Next phase:** Phase 4 - Main App (Home, Calendar, Cash Flow, Settings, Add Transaction modal)