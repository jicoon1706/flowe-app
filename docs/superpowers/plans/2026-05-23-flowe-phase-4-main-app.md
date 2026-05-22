# Flowe Phase 4: Main App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the main app screens — Home, Calendar, Cash Flow, Settings, and Add Transaction modal with BottomNav integration

**Architecture:** Tab-based main app with stack navigation for sub-screens. Zustand stores manage all app state. React Navigation Stack + Bottom Tabs.

**Tech Stack:** React Navigation Stack, React Navigation Bottom Tabs, Zustand, React Native Reanimated

---

## File Structure

```
src/
├── app/(main)/
│   ├── _layout.tsx           # Main tab navigator with BottomNav
│   ├── index.tsx              # Home screen
│   ├── calendar.tsx           # Calendar screen
│   ├── cashflow.tsx           # Cash Flow screen
│   ├── settings.tsx           # Settings screen
│   └── add-transaction.tsx    # Add Transaction modal
├── components/home/
│   ├── AffirmationCard.tsx    # Daily affirmation card
│   ├── BalanceBanner.tsx      # Total balance display
│   ├── AccountCards.tsx        # Horizontal account cards
│   └── RecentTransactions.tsx  # Recent transactions list
├── stores/
│   ├── transactionStore.ts    # Transaction store
│   └── cashFlowStore.ts        # Cash flow store (assets/liabilities)
└── components/common/
    └── BottomNav.tsx           # Updated BottomNav with tab integration
```

---

## Task 1: Create Transaction Store

**Files:** `src/stores/transactionStore.ts` (create), `src/stores/index.ts` (update)

- [ ] **Step 1: Create transaction store**

Create `C:\Users\jicoo\FloweApp\src\stores\transactionStore.ts`:
```typescript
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
```

- [ ] **Step 2: Update stores index**

Update `C:\Users\jicoo\FloweApp\src\stores\index.ts`:
```typescript
export { useAuthStore } from './authStore';
export { useAccountStore } from './accountStore';
export { useTransactionStore } from './transactionStore';
```

---

## Task 2: Create Home Screen Components

**Files:** `src/components/home/AffirmationCard.tsx`, `src/components/home/BalanceBanner.tsx`, `src/components/home/AccountCards.tsx`, `src/components/home/RecentTransactions.tsx`, `src/components/home/index.ts`

- [ ] **Step 1: Create AffirmationCard component**

Create `C:\Users\jicoo\FloweApp\src\components\home\AffirmationCard.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useState } from 'react';
import { colors } from '../../theme';

const AFFIRMATIONS = [
  { text: "The rich don't work for money, money works for them.", category: 'Investing' },
  { text: "Financial freedom is available to those who learn the difference.", category: 'Mindset' },
  { text: "Savings is the gap between your income and your expenses.", category: 'Saving' },
  { text: "Awareness of your spending is the first step to wealth.", category: 'Awareness' },
  { text: "Invest in your knowledge before you invest in assets.", category: 'Investing' },
];

interface AffirmationCardProps {
  onShare?: () => void;
}

export function AffirmationCard({ onShare }: AffirmationCardProps) {
  const [favorited, setFavorited] = useState(false);
  const heartScale = useSharedValue(1);

  const randomAffirmation = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];

  const handleFavorite = () => {
    heartScale.value = withSpring(1.3, { damping: 10 }, () => {
      heartScale.value = withSpring(1);
    });
    setFavorited(!favorited);
  };

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: colors.primary + '30' }]}>
          <Text style={[styles.badgeText, { color: colors.primary }]}>
            {randomAffirmation.category}
          </Text>
        </View>
        <Animated.View style={heartStyle}>
          <Pressable onPress={handleFavorite}>
            <Text style={styles.heart}>{favorited ? '❤️' : '🤍'}</Text>
          </Pressable>
        </Animated.View>
      </View>
      <Text style={styles.quote}>"{randomAffirmation.text}"</Text>
      <Text style={styles.attribution}>— Robert Kiyosaki</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  heart: {
    fontSize: 20,
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    color: colors.primaryForeground,
    lineHeight: 24,
    marginBottom: 8,
  },
  attribution: {
    fontSize: 12,
    color: colors.primaryForeground,
    opacity: 0.8,
  },
});
```

- [ ] **Step 2: Create BalanceBanner component**

Create `C:\Users\jicoo\FloweApp\src\components\home\BalanceBanner.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';

export function BalanceBanner() {
  const [visible, setVisible] = useState(true);
  const accounts = useAccountStore((s) => s.accounts);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Total Balance</Text>
        <Pressable onPress={() => setVisible(!visible)} style={styles.eyeButton}>
          {visible ? (
            <Eye size={20} color={colors.foreground} />
          ) : (
            <EyeOff size={20} color={colors.foreground} />
          )}
        </Pressable>
      </View>
      <Text style={styles.amount}>
        {visible ? `RM ${totalBalance.toFixed(2)}` : 'RM -----'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  eyeButton: {
    padding: 4,
  },
  amount: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.foreground,
  },
});
```

- [ ] **Step 3: Create AccountCards component**

Create `C:\Users\jicoo\FloweApp\src\components\home\AccountCards.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';
import type { Account, BankAccount, TabungAccount, WalletAccount } from '../../types';

interface AccountCardsProps {
  onSelectAccount: (account: Account) => void;
  onSelectTabung: (tabung: TabungAccount) => void;
}

export function AccountCards({ onSelectAccount, onSelectTabung }: AccountCardsProps) {
  const accounts = useAccountStore((s) => s.accounts);

  if (accounts.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No accounts yet</Text>
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {accounts.map((account) => (
        <Pressable
          key={account.id}
          onPress={() => {
            if (account.type === 'tabung') {
              onSelectTabung(account as TabungAccount);
            } else {
              onSelectAccount(account);
            }
          }}
          style={[styles.card, { backgroundColor: account.color + '20' }]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.icon}>
              {account.type === 'bank' ? '🏦' : account.type === 'tabung' ? '🐷' : '👛'}
            </Text>
            <Text style={[styles.balance, { color: account.color }]}>
              RM {account.balance.toFixed(2)}
            </Text>
          </View>
          <Text style={styles.name}>{account.name}</Text>
          {account.type === 'bank' && (
            <Text style={styles.detail}>
              ****{(account as BankAccount).last4Digits}
            </Text>
          )}
          {account.type === 'tabung' && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.min((account.balance / account.target) * 100, 100)}%`,
                      backgroundColor: account.color,
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                {((account.balance / account.target) * 100).toFixed(0)}%
              </Text>
            </View>
          )}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 4,
    gap: 12,
  },
  card: {
    width: 140,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  icon: {
    fontSize: 24,
  },
  balance: {
    fontSize: 14,
    fontWeight: '700',
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: 4,
  },
  detail: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: colors.muted,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    color: colors.mutedForeground,
  },
  empty: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.mutedForeground,
    fontSize: 14,
  },
});
```

- [ ] **Step 4: Create RecentTransactions component**

Create `C:\Users\jicoo\FloweApp\src\components\home\RecentTransactions.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../theme';
import { useTransactionStore } from '../../stores';
import type { Transaction } from '../../types';

interface RecentTransactionsProps {
  onSeeAll: () => void;
  onSelectTransaction?: (transaction: Transaction) => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Bills: '📄',
  Shopping: '🛍️',
  Income: '💰',
  Others: '📦',
};

export function RecentTransactions({ onSeeAll, onSelectTransaction }: RecentTransactionsProps) {
  const transactions = useTransactionStore((s) => s.transactions);
  const recent = transactions.slice(0, 5);

  const formatAmount = (transaction: Transaction) => {
    const prefix = transaction.type === 'expense' ? '-' : '+';
    return `${prefix} RM ${transaction.amount.toFixed(2)}`;
  };

  const getAmountColor = (transaction: Transaction) => {
    return transaction.type === 'expense' ? colors.destructive : '#6bcf7f';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recent Transactions</Text>
        <Pressable onPress={onSeeAll}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      {recent.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No transactions yet</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {recent.map((transaction) => (
            <Pressable
              key={transaction.id}
              onPress={() => onSelectTransaction?.(transaction)}
              style={styles.row}
            >
              <View style={styles.rowLeft}>
                <Text style={styles.icon}>
                  {CATEGORY_ICONS[transaction.category] || '📦'}
                </Text>
                <View>
                  <Text style={styles.name}>{transaction.name}</Text>
                  <Text style={styles.date}>{transaction.date}</Text>
                </View>
              </View>
              <Text style={[styles.amount, { color: getAmountColor(transaction) }]}>
                {formatAmount(transaction)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.foreground,
  },
  seeAll: {
    fontSize: 14,
    color: colors.primary,
  },
  list: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 24,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
  },
  date: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.mutedForeground,
    fontSize: 14,
  },
});
```

- [ ] **Step 5: Create components index**

Create `C:\Users\jicoo\FloweApp\src\components\home\index.ts`:
```typescript
export { AffirmationCard } from './AffirmationCard';
export { BalanceBanner } from './BalanceBanner';
export { AccountCards } from './AccountCards';
export { RecentTransactions } from './RecentTransactions';
```

---

## Task 3: Create Main App Layout with BottomNav

**Files:** `src/app/(main)/_layout.tsx` (create), `src/app/_layout.tsx` (update)

- [ ] **Step 1: Create MainTabs layout with BottomNav**

Create `C:\Users\jicoo\FloweApp\src\app\(main)\_layout.tsx`:
```typescript
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { colors } from '../../theme';
import { BottomNav } from '../../components/common';
import type { TabId } from '../../components/common/BottomNav';

// Placeholder screens
import HomeScreen from './index';
import CalendarScreen from './calendar';
import CashFlowScreen from './cashflow';
import SettingsScreen from './settings';

const Tab = createBottomTabNavigator();

type MainStackParamList = {
  Home: undefined;
  Calendar: undefined;
  CashFlow: undefined;
  Settings: undefined;
};

export default function MainLayout() {
  return (
    <View style={styles.container}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
        }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Calendar" component={CalendarScreen} />
        <Tab.Screen name="CashFlow" component={CashFlowScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
```

- [ ] **Step 2: Update main _layout to use MainLayout**

Update `C:\Users\jicoo\FloweApp\src\app\_layout.tsx` to use MainLayout instead of MainTabs:

Find and update:
```typescript
// Change import and usage
import MainLayout from './(main)/_layout';

// In the stage === 'app' block:
<Stack.Screen name="Main" component={MainLayout} />
```

---

## Task 4: Build Home Screen

**Files:** `src/app/(main)/index.tsx` (create)

- [ ] **Step 1: Create Home screen**

Create `C:\Users\jicoo\FloweApp\src\app\(main)\index.tsx`:
```typescript
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Lock } from 'lucide-react-native';
import { AffirmationCard, BalanceBanner, AccountCards, RecentTransactions } from '../../components/home';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';
import type { Account, TabungAccount } from '../../types';

export default function HomeScreen() {
  const name = useAuthStore((s) => s.name) || 'there';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handleSelectAccount = (account: Account) => {
    // Navigate to account detail - placeholder for now
    console.log('Selected account:', account.id);
  };

  const handleSelectTabung = (tabung: TabungAccount) => {
    // Navigate to tabung detail - placeholder for now
    console.log('Selected tabung:', tabung.id);
  };

  const handleSeeAll = () => {
    // Navigate to calendar - placeholder for now
    console.log('See all transactions');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text style={styles.greetingText}>{getGreeting()}</Text>
            <Text style={styles.nameText}>{name}</Text>
          </View>
          <View style={styles.headerIcons}>
            <Bell size={24} color={colors.foreground} />
            <Lock size={24} color={colors.foreground} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <AffirmationCard />
          <BalanceBanner />
          <AccountCards onSelectAccount={handleSelectAccount} onSelectTabung={handleSelectTabung} />
          <RecentTransactions onSeeAll={handleSeeAll} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  greeting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greetingText: {
    fontSize: 16,
    color: colors.mutedForeground,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.foreground,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  content: {
    flex: 1,
  },
});
```

---

## Task 5: Build Calendar Screen

**Files:** `src/app/(main)/calendar.tsx` (create)

- [ ] **Step 1: Create Calendar screen**

Create `C:\Users\jicoo\FloweApp\src\app\(main)\calendar.tsx`:
```typescript
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { useTransactionStore } from '../../stores';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, getDay } from 'date-fns';

export default function CalendarScreen() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const transactions = useTransactionStore((s) => s.transactions);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const monthLabel = format(currentMonth, 'MMMM yyyy');

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getTransactionsForDay = (date: Date) => {
    return transactions.filter((t) => t.date.startsWith(format(date, 'yyyy-MM-dd')));
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income' && t.date.startsWith(format(currentMonth, 'yyyy-MM')))
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(format(currentMonth, 'yyyy-MM')))
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Calendar</Text>
      </View>

      {/* Month Summary */}
      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryAmount, { color: '#6bcf7f' }]}>+ RM {totalIncome.toFixed(2)}</Text>
          <Text style={styles.summaryLabel}>Income</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryAmount, { color: colors.destructive }]}>- RM {totalExpense.toFixed(2)}</Text>
          <Text style={styles.summaryLabel}>Expense</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryAmount}>
            RM {(totalIncome - totalExpense).toFixed(2)}
          </Text>
          <Text style={styles.summaryLabel}>Net</Text>
        </View>
      </View>

      {/* Month Navigator */}
      <View style={styles.monthNav}>
        <Pressable onPress={prevMonth} style={styles.navButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.monthLabel}>{monthLabel}</Text>
        <Pressable onPress={nextMonth} style={styles.navButton}>
          <ChevronRight size={24} color={colors.foreground} />
        </Pressable>
      </View>

      {/* Calendar Grid */}
      <View style={styles.calendar}>
        {/* Day headers */}
        <View style={styles.dayHeaders}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <Text key={day} style={styles.dayHeader}>{day}</Text>
          ))}
        </View>

        {/* Days grid */}
        <View style={styles.daysGrid}>
          {/* Empty cells for first day offset */}
          {Array.from({ length: getDay(startOfMonth(currentMonth)) }).map((_, i) => (
            <View key={`empty-${i}`} style={styles.dayCell} />
          ))}

          {days.map((day) => {
            const dayTransactions = getTransactionsForDay(day);
            const hasIncome = dayTransactions.some((t) => t.type === 'income');
            const hasExpense = dayTransactions.some((t) => t.type === 'expense');
            const today = isToday(day);

            return (
              <View key={day.toISOString()} style={styles.dayCell}>
                <View style={[styles.dayCircle, today && styles.dayCircleToday]}>
                  <Text style={[styles.dayText, today && styles.dayTextToday]}>
                    {format(day, 'd')}
                  </Text>
                </View>
                <View style={styles.dots}>
                  {hasIncome && <View style={[styles.dot, { backgroundColor: '#6bcf7f' }]} />}
                  {hasExpense && <View style={[styles.dot, { backgroundColor: colors.destructive }]} />}
                </View>
              </View>
            );
          })}
        </View>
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
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
  },
  summary: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  summaryAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  monthNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  navButton: {
    padding: 8,
  },
  monthLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
  },
  calendar: {
    paddingHorizontal: 16,
  },
  dayHeaders: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '500',
    color: colors.mutedForeground,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleToday: {
    backgroundColor: colors.primary,
  },
  dayText: {
    fontSize: 14,
    color: colors.foreground,
  },
  dayTextToday: {
    color: colors.primaryForeground,
    fontWeight: '600',
  },
  dots: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});
```

---

## Task 6: Build Cash Flow Screen

**Files:** `src/app/(main)/cashflow.tsx` (create)

- [ ] **Step 1: Create Cash Flow screen**

Create `C:\Users\jicoo\FloweApp\src\app\(main)\cashflow.tsx`:
```typescript
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Info } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';

const FINANCIAL_CLASSES = [
  {
    emoji: '😟',
    class: 'Concerned',
    pattern: 'Poor Pattern',
    description: 'No assets, no passive income, working just to pay bills',
  },
  {
    emoji: '😐',
    class: 'Neutral',
    pattern: 'Middle Class',
    description: 'Working hard, but liabilities drain income',
  },
  {
    emoji: '💎',
    class: 'Diamond',
    pattern: 'Rich Pattern',
    description: 'Passive income exceeds expenses',
  },
];

export default function CashFlowScreen() {
  const [financialClass, setFinancialClass] = useState(0);

  const current = FINANCIAL_CLASSES[financialClass];

  const totalAssets = 12500;
  const totalLiabilities = 3500;
  const passiveIncome = 800;
  const netWorth = totalAssets - totalLiabilities;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Cash Flow</Text>
          <Info size={24} color={colors.foreground} />
        </View>

        {/* Financial Class Badge */}
        <View style={[styles.classCard, { backgroundColor: colors.primary + '20' }]}>
          <Text style={styles.classEmoji}>{current.emoji}</Text>
          <View style={styles.classInfo}>
            <Text style={[styles.classLabel, { color: colors.primary }]}>{current.class}</Text>
            <Text style={styles.classPattern}>{current.pattern}</Text>
          </View>
        </View>

        {/* 4-Stat Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>RM {totalAssets.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Assets</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.destructive }]}>RM {totalLiabilities.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Liabilities</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#6bcf7f' }]}>RM {passiveIncome.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Passive Income</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: netWorth >= 0 ? '#6bcf7f' : colors.destructive }]}>
              RM {netWorth.toLocaleString()}
            </Text>
            <Text style={styles.statLabel}>Net Worth</Text>
          </View>
        </View>

        {/* Cash Flow Diagram */}
        <View style={styles.diagramCard}>
          <Text style={styles.diagramTitle}>Your Cash Flow Pattern</Text>
          <View style={styles.diagram}>
            {financialClass === 0 && (
              <View style={styles.poorDiagram}>
                <Text style={styles.diagramEmoji}>💼 → 💸 → 😢 → 💸 Gone!</Text>
                <Text style={styles.diagramDesc}>Job income goes to expenses, nothing left</Text>
              </View>
            )}
            {financialClass === 1 && (
              <View style={styles.middleDiagram}>
                <Text style={styles.diagramEmoji}>💼 → 💸 → 🏠🚗 → 🔄 Treadmill</Text>
                <Text style={styles.diagramDesc}>Working harder to maintain lifestyle</Text>
              </View>
            )}
            {financialClass === 2 && (
              <View style={styles.richDiagram}>
                <Text style={styles.diagramEmoji}>🏆 → 💰 → 📈 → 🔄 Reinvest</Text>
                <Text style={styles.diagramDesc}>Assets generate income that reinvests</Text>
              </View>
            )}
          </View>
          <Text style={styles.patternHint}>{current.description}</Text>
        </View>

        {/* Assets Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Assets</Text>
            <Text style={[styles.sectionAdd, { color: colors.primary }]}>+ Add</Text>
          </View>
          <View style={styles.sectionList}>
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listItemName}>ASB</Text>
                <Text style={styles.listItemDetail}>RM 10,000 • RM 50/mo</Text>
              </View>
              <Text style={[styles.listItemValue, { color: '#6bcf7f' }]}>RM 10,000</Text>
            </View>
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listItemName}>Savings Account</Text>
                <Text style={styles.listItemDetail}>RM 500 • Interest 2%</Text>
              </View>
              <Text style={[styles.listItemValue, { color: '#6bcf7f' }]}>RM 2,500</Text>
            </View>
          </View>
        </View>

        {/* Liabilities Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Liabilities</Text>
            <Text style={[styles.sectionAdd, { color: colors.primary }]}>+ Add</Text>
          </View>
          <View style={styles.sectionList}>
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listItemName}>Car Loan</Text>
                <Text style={styles.listItemDetail}>RM 700/mo • 5.5% interest</Text>
              </View>
              <Text style={[styles.listItemValue, { color: colors.destructive }]}>RM 35,000</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
  },
  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    gap: 16,
  },
  classEmoji: {
    fontSize: 40,
  },
  classInfo: {
    flex: 1,
  },
  classLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  classPattern: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  diagramCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  diagramTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 12,
  },
  diagram: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  diagramEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  diagramDesc: {
    fontSize: 12,
    color: colors.mutedForeground,
    textAlign: 'center',
  },
  patternHint: {
    fontSize: 12,
    color: colors.mutedForeground,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  section: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.foreground,
  },
  sectionAdd: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionList: {
    backgroundColor: colors.card,
    borderRadius: 12,
    overflow: 'hidden',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  listItemName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: 2,
  },
  listItemDetail: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  listItemValue: {
    fontSize: 14,
    fontWeight: '600',
  },
});
```

---

## Task 7: Build Settings Screen

**Files:** `src/app/(main)/settings.tsx` (create)

- [ ] **Step 1: Create Settings screen**

Create `C:\Users\jicoo\FloweApp\src\app\(main)\settings.tsx`:
```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, User } from 'lucide-react-native';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

export default function SettingsScreen() {
  const name = useAuthStore((s) => s.name) || 'User';

  const SettingGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.groupContent}>{children}</View>
    </View>
  );

  const SettingItem = ({
    label,
    value,
    onPress,
  }: {
    label: string;
    value?: string;
    onPress?: () => void;
  }) => (
    <Pressable style={styles.item} onPress={onPress}>
      <Text style={styles.itemLabel}>{label}</Text>
      <View style={styles.itemRight}>
        {value && <Text style={styles.itemValue}>{value}</Text>}
        <ChevronRight size={20} color={colors.mutedForeground} />
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Profile Card */}
        <Pressable style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={32} color={colors.primaryForeground} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{name}</Text>
            <Text style={styles.profileHint}>Tap to edit profile</Text>
          </View>
          <ChevronRight size={20} color={colors.mutedForeground} />
        </Pressable>

        {/* Settings Groups */}
        <SettingGroup title="Account">
          <SettingItem label="Display Name" value={name} />
        </SettingGroup>

        <SettingGroup title="Security">
          <SettingItem label="Change PIN" />
          <SettingItem label="Fingerprint" value="Enabled" />
          <SettingItem label="Auto-lock Timer" value="Immediately" />
        </SettingGroup>

        <SettingGroup title="App Settings">
          <SettingItem label="Currency" value="RM (MYR)" />
          <SettingItem label="Notifications" value="On" />
          <SettingItem label="Manage Categories" />
          <SettingItem label="Recurring Payments" />
          <SettingItem label="Balance Visibility" value="Always show" />
        </SettingGroup>

        <SettingGroup title="Affirmations">
          <SettingItem label="Show on Home" value="Yes" />
          <SettingItem label="Daily Reminder" value="9:00 AM" />
        </SettingGroup>

        <SettingGroup title="Data">
          <SettingItem label="Export Data" />
          <Pressable style={styles.dangerItem}>
            <Text style={styles.dangerText}>Reset App</Text>
          </Pressable>
        </SettingGroup>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Flowe v1.0.0</Text>
          <Text style={styles.footerText}>Personal Finance Tracker</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  header: {
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    gap: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryForeground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primaryForeground,
    marginBottom: 2,
  },
  profileHint: {
    fontSize: 12,
    color: colors.primaryForeground,
    opacity: 0.8,
  },
  group: {
    marginBottom: 24,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.mutedForeground,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  groupContent: {
    backgroundColor: colors.card,
    borderRadius: 12,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemLabel: {
    fontSize: 16,
    color: colors.foreground,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itemValue: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  dangerItem: {
    padding: 16,
    alignItems: 'center',
  },
  dangerText: {
    fontSize: 16,
    color: colors.destructive,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
```

---

## Task 8: Build Add Transaction Modal

**Files:** `src/app/(main)/add-transaction.tsx` (create)

- [ ] **Step 1: Create Add Transaction modal**

Create `C:\Users\jicoo\FloweApp\src\app\(main)\add-transaction.tsx`:
```typescript
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Camera } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { Input, Button } from '../../components/common';
import { useAccountStore, useTransactionStore } from '../../stores';
import type { TransactionType } from '../../types';

const CATEGORIES = [
  { id: 'food', label: 'Food', icon: '🍔' },
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'bills', label: 'Bills', icon: '📄' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'income', label: 'Income', icon: '💰' },
  { id: 'others', label: 'Others', icon: '📦' },
];

export default function AddTransactionScreen() {
  const accounts = useAccountStore((s) => s.accounts);
  const addTransaction = useTransactionStore((s) => s.addTransaction);

  const [type, setType] = useState<TransactionType>('expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('others');
  const [accountId, setAccountId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = () => {
    if (!name || !amount || !accountId) return;

    const transaction = {
      id: `txn_${Date.now()}`,
      type,
      name,
      amount: parseFloat(amount),
      category,
      accountId,
      date,
    };

    addTransaction(transaction);
    // Reset form
    setName('');
    setAmount('');
    setCategory('others');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Add Transaction</Text>
      </View>

      {/* Type Tabs */}
      <View style={styles.tabs}>
        {(['expense', 'income', 'transfer'] as TransactionType[]).map((t) => (
          <Pressable
            key={t}
            onPress={() => setType(t)}
            style={[styles.tab, type === t && styles.tabActive]}
          >
            <Text style={[styles.tabText, type === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView style={styles.form} contentContainerStyle={styles.formContent}>
        <Input
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="e.g., Lunch at Mamak"
        />

        <Input
          label="Amount (RM)"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="numeric"
        />

        {/* Category Chips */}
        <View style={styles.field}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.chips}>
            {CATEGORIES.filter((c) => type !== 'income' || c.id === 'income').map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                style={[styles.chip, category === cat.id && styles.chipActive]}
              >
                <Text style={styles.chipIcon}>{cat.icon}</Text>
                <Text style={[styles.chipLabel, category === cat.id && styles.chipLabelActive]}>
                  {cat.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Account Selector */}
        <View style={styles.field}>
          <Text style={styles.label}>Account</Text>
          <View style={styles.accountList}>
            {accounts.map((account) => (
              <Pressable
                key={account.id}
                onPress={() => setAccountId(account.id)}
                style={[styles.accountItem, accountId === account.id && styles.accountItemActive]}
              >
                <Text style={styles.accountName}>{account.name}</Text>
                <Text style={styles.accountBalance}>RM {account.balance.toFixed(2)}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Date */}
        <Input
          label="Date"
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
        />

        {/* Scan Receipt Button */}
        <Pressable style={styles.scanButton}>
          <Camera size={20} color={colors.primary} />
          <Text style={styles.scanButtonText}>Scan Receipt</Text>
        </Pressable>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.footer}>
        <Button
          title={type === 'transfer' ? 'Transfer' : 'Submit'}
          onPress={handleSubmit}
          disabled={!name || !amount || !accountId}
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.card,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.mutedForeground,
  },
  tabTextActive: {
    color: colors.primaryForeground,
  },
  form: {
    flex: 1,
  },
  formContent: {
    padding: 16,
    gap: 16,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: 8,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '20',
  },
  chipIcon: {
    fontSize: 16,
  },
  chipLabel: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  chipLabelActive: {
    color: colors.primary,
  },
  accountList: {
    gap: 8,
  },
  accountItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  accountItemActive: {
    borderColor: colors.primary,
  },
  accountName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
  },
  accountBalance: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
  },
  scanButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primaryForeground,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
```

---

## Task 9: Verify Build

- [ ] **Step 1: Run TypeScript check**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

- [ ] **Step 2: Start Expo dev server**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx expo start
```

Expected: Metro bundler starts without errors

---

## Summary

After Phase 4:
- Main app with 4 tabs: Home, Calendar, Cash Flow, Settings
- Add Transaction modal
- Transaction store with persistence
- Home components: AffirmationCard, BalanceBanner, AccountCards, RecentTransactions
- All screens use consistent dark theme styling

**Next phase:** Phase 5 - Home Sub-screens (AccountDetail, TabungDetail, NewTabung, Analysis, Learn, Notifications)