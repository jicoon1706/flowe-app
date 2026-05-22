# Flowe Phase 5: Home Sub-screens Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement.

**Goal:** Build home sub-screens — AccountDetail, TabungDetail, NewTabung, Analysis, Learn, Notifications

**Tech Stack:** React Navigation Stack, React Native Reanimated, Zustand

---

## Task 1: Account Detail Screen

**Files:** `src/app/(main)/account/[id].tsx` (create)

- [ ] **Step 1: Create account detail screen**

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft, Copy, Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { useAccountStore, useTransactionStore } from '../../stores';
import type { BankAccount, WalletAccount } from '../../types';

type AccountDetailRouteProp = RouteProp<{ AccountDetail: { accountId: string } }, 'AccountDetail'>;

export default function AccountDetailScreen() {
  const route = useRoute<AccountDetailRouteProp>();
  const navigation = useNavigation();
  const { accountId } = route.params;

  const accounts = useAccountStore((s) => s.accounts);
  const account = accounts.find((a) => a.id === accountId) as BankAccount | WalletAccount | undefined;
  const transactions = useTransactionStore((s) => s.transactions);
  const accountTransactions = transactions.filter((t) => t.accountId === accountId);

  const [balanceVisible, setBalanceVisible] = useState(true);

  if (!account) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Account not found</Text>
      </SafeAreaView>
    );
  }

  const monthlyIncome = accountTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpenses = accountTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>{account.name}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceAmount}>
              {balanceVisible ? `RM ${account.balance.toFixed(2)}` : 'RM -----'}
            </Text>
            <Pressable onPress={() => setBalanceVisible(!balanceVisible)}>
              {balanceVisible ? <EyeOff size={20} color={colors.mutedForeground} /> : <Eye size={20} color={colors.mutedForeground} />}
            </Pressable>
          </View>
          {account.type === 'bank' && (
            <Text style={styles.accountNumber}>****{account.last4Digits}</Text>
          )}
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={[styles.statAmount, { color: '#6bcf7f' }]}>+ RM {monthlyIncome.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Income</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.statAmount, { color: colors.destructive }]}>- RM {monthlyExpenses.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Expenses</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {accountTransactions.length === 0 ? (
          <Text style={styles.emptyText}>No transactions yet</Text>
        ) : (
          <View style={styles.transactionList}>
            {accountTransactions.slice(0, 10).map((t) => (
              <View key={t.id} style={styles.transactionItem}>
                <Text style={styles.transactionName}>{t.name}</Text>
                <Text style={styles.transactionDate}>{t.date}</Text>
                <Text style={[styles.transactionAmount, { color: t.type === 'income' ? '#6bcf7f' : colors.destructive }]}>
                  {t.type === 'income' ? '+' : '-'} RM {t.amount.toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  placeholder: { width: 40 },
  content: { padding: 16, paddingBottom: 100 },
  balanceCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, marginBottom: 16 },
  balanceLabel: { fontSize: 14, color: colors.mutedForeground, marginBottom: 8 },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  balanceAmount: { fontSize: 28, fontWeight: '700', color: colors.foreground },
  accountNumber: { fontSize: 14, color: colors.mutedForeground, marginTop: 8 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  stat: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center' },
  statAmount: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  statLabel: { fontSize: 12, color: colors.mutedForeground },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 12 },
  transactionList: { gap: 8 },
  transactionItem: { backgroundColor: colors.card, borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  transactionName: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  transactionDate: { fontSize: 12, color: colors.mutedForeground },
  transactionAmount: { fontSize: 14, fontWeight: '600' },
  error: { color: colors.destructive, textAlign: 'center', marginTop: 40 },
  emptyText: { color: colors.mutedForeground, textAlign: 'center', marginTop: 20 },
});
```

---

## Task 2: Tabung Detail Screen

**Files:** `src/app/(main)/tabung/[id].tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import Animated, { useAnimatedProps, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';
import type { TabungAccount } from '../../types';

type TabungDetailRouteProp = RouteProp<{ TabungDetail: { tabungId: string } }, 'TabungDetail'>;

export default function TabungDetailScreen() {
  const route = useRoute<TabungDetailRouteProp>();
  const navigation = useNavigation();
  const { tabungId } = route.params;

  const accounts = useAccountStore((s) => s.accounts);
  const tabung = accounts.find((a) => a.id === tabungId) as TabungAccount | undefined;

  if (!tabung) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Tabung not found</Text>
      </SafeAreaView>
    );
  }

  const progress = Math.min((tabung.balance / tabung.target) * 100, 100);
  const remaining = tabung.target - tabung.balance;
  const daysLeft = Math.max(0, Math.ceil((new Date(tabung.toDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const weeklyNeeded = daysLeft > 0 ? remaining / (daysLeft / 7) : remaining;

  const iconMap: Record<string, string> = { piggy: '🐷', coin: '🪙', home: '🏠', gift: '🎁', car: '🚗', rocket: '🚀', palm: '🌴', building: '🏢', train: '🚂', target: '🎯' };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>{tabung.name}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.progressCard, { backgroundColor: tabung.color + '20' }]}>
          <Text style={styles.emoji}>{iconMap[tabung.icon] || '🐷'}</Text>
          <Text style={[styles.progressPercent, { color: tabung.color }]}>{progress.toFixed(0)}%</Text>
          <Text style={styles.progressLabel}>of RM {tabung.target.toLocaleString()}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: tabung.color }]} />
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>RM {remaining.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Remaining</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{daysLeft}</Text>
            <Text style={styles.statLabel}>Days Left</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>RM {weeklyNeeded.toFixed(0)}/wk</Text>
            <Text style={styles.statLabel}>Weekly Target</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={[styles.actionButton, { backgroundColor: colors.primary }]}>
            <Text style={styles.actionButtonText}>Top Up</Text>
          </Pressable>
          <Pressable style={[styles.actionButton, styles.actionButtonSecondary]}>
            <Text style={[styles.actionButtonTextSecondary]}>Withdraw</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  placeholder: { width: 40 },
  content: { padding: 16, paddingBottom: 100 },
  progressCard: { borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 24 },
  emoji: { fontSize: 48, marginBottom: 12 },
  progressPercent: { fontSize: 36, fontWeight: '700', marginBottom: 4 },
  progressLabel: { fontSize: 14, color: colors.mutedForeground, marginBottom: 16 },
  progressBar: { width: '100%', height: 8, backgroundColor: colors.muted, borderRadius: 4 },
  progressFill: { height: 8, borderRadius: 4 },
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  stat: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 14, fontWeight: '700', color: colors.foreground, marginBottom: 4 },
  statLabel: { fontSize: 11, color: colors.mutedForeground },
  actions: { flexDirection: 'row', gap: 12 },
  actionButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  actionButtonSecondary: { backgroundColor: colors.card },
  actionButtonText: { fontSize: 16, fontWeight: '600', color: colors.primaryForeground },
  actionButtonTextSecondary: { fontSize: 16, fontWeight: '600', color: colors.foreground },
  error: { color: colors.destructive, textAlign: 'center', marginTop: 40 },
});
```

---

## Task 3: New Tabung Screen

**Files:** `src/app/(main)/tabung/new.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { Input, Button } from '../../components/common';
import { useAccountStore } from '../../stores';
import { TABUNG_ICONS, TABUNG_COLORS } from '../../utils/constants';
import type { TabungAccount } from '../../types';

const TEMPLATES = [
  { id: 'emergency', label: 'Emergency Fund', icon: '🆘', color: '#ff4444' },
  { id: ' Raya', label: 'Tabung Raya', icon: '🎉', color: '#C5FF00' },
  { id: 'holiday', label: 'Holiday', icon: '✈️', color: '#00d4ff' },
  { id: 'gadget', label: 'New Gadget', icon: '📱', color: '#6bcf7f' },
];

export default function NewTabungScreen() {
  const navigation = useNavigation();
  const addAccount = useAccountStore((s) => s.addAccount);

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('piggy');
  const [selectedColor, setSelectedColor] = useState(TABUNG_COLORS[0]);
  const [step, setStep] = useState(1);

  const iconMap: Record<string, string> = { piggy: '🐷', coin: '🪙', home: '🏠', gift: '🎁', car: '🚗', rocket: '🚀', palm: '🌴', building: '🏢', train: '🚂', target: '🎯' };

  const handleCreate = () => {
    if (!name || !target) return;
    const newTabung: TabungAccount = {
      id: `tabung_${Date.now()}`,
      type: 'tabung',
      name,
      target: parseFloat(target),
      balance: 0,
      fromDate: new Date().toISOString().split('T')[0],
      toDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      icon: selectedIcon,
      color: selectedColor,
    };
    addAccount(newTabung);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>New Tabung</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {step === 1 && (
          <>
            <Text style={styles.sectionTitle}>Choose a template</Text>
            <View style={styles.templates}>
              {TEMPLATES.map((t) => (
                <Pressable key={t.id} style={styles.template}>
                  <Text style={styles.templateEmoji}>{t.icon}</Text>
                  <Text style={styles.templateLabel}>{t.label}</Text>
                </Pressable>
              ))}
              <Pressable style={styles.template}>
                <Text style={styles.templateEmoji}>✨</Text>
                <Text style={styles.templateLabel}>Start from Scratch</Text>
              </Pressable>
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Input label="Tabung Name" value={name} onChangeText={setName} placeholder="e.g., Holiday Fund" />
            <Input label="Target Amount (RM)" value={target} onChangeText={setTarget} placeholder="500" keyboardType="numeric" />

            <Text style={styles.sectionTitle}>Select Icon</Text>
            <View style={styles.iconGrid}>
              {TABUNG_ICONS.map((icon) => (
                <Pressable key={icon} onPress={() => setSelectedIcon(icon)} style={[styles.iconButton, selectedIcon === icon && styles.iconButtonSelected]}>
                  <Text style={styles.iconEmoji}>{iconMap[icon]}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Select Color</Text>
            <View style={styles.colorGrid}>
              {TABUNG_COLORS.map((color) => (
                <Pressable key={color} onPress={() => setSelectedColor(color)} style={[styles.colorButton, { backgroundColor: color }, selectedColor === color && styles.colorButtonSelected]} />
              ))}
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step === 1 && <Button title="Next" onPress={() => setStep(2)} fullWidth disabled={!name && !target} />}
        {step === 2 && (
          <View style={styles.footerButtons}>
            <Button title="Back" onPress={() => setStep(1)} variant="secondary" />
            <Button title="Create Tabung" onPress={handleCreate} fullWidth disabled={!name || !target} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  placeholder: { width: 40 },
  content: { padding: 16, flex: 1 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 12, marginTop: 16 },
  templates: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  template: { width: '47%', backgroundColor: colors.card, borderRadius: 16, padding: 20, alignItems: 'center' },
  templateEmoji: { fontSize: 32, marginBottom: 8 },
  templateLabel: { fontSize: 12, fontWeight: '500', color: colors.foreground, textAlign: 'center' },
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  iconButton: { width: 48, height: 48, borderRadius: 12, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  iconButtonSelected: { borderWidth: 2, borderColor: colors.primary },
  iconEmoji: { fontSize: 24 },
  colorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  colorButton: { width: 40, height: 40, borderRadius: 20 },
  colorButtonSelected: { borderWidth: 3, borderColor: colors.foreground },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: colors.border },
  footerButtons: { flexDirection: 'row', gap: 12 },
});
```

---

## Task 4: Analysis Screen

**Files:** `src/app/(main)/analysis.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sparkles } from 'lucide-react-native';
import { colors } from '../../theme';
import { useTransactionStore } from '../../stores';

export default function AnalysisScreen() {
  const transactions = useTransactionStore((s) => s.transactions);

  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthlyTransactions = transactions.filter((t) => t.date.startsWith(currentMonth));

  const income = monthlyTransactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = monthlyTransactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netSavings = income - expenses;
  const savingsRate = income > 0 ? (netSavings / income) * 100 : 0;

  const categoryBreakdown = monthlyTransactions.reduce((acc, t) => {
    if (t.type !== 'expense') return acc;
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const topCategories = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Analysis</Text>
        <Sparkles size={24} color={colors.primary} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.heroCard, { backgroundColor: savingsRate > 20 ? '#6bcf7f20' : savingsRate > 0 ? colors.primary + '20' : colors.destructive + '20' }]}>
          <Text style={styles.heroLabel}>Net Savings</Text>
          <Text style={[styles.heroAmount, { color: savingsRate > 20 ? '#6bcf7f' : savingsRate > 0 ? colors.primary : colors.destructive }]}>
            RM {netSavings.toFixed(2)}
          </Text>
          <Text style={styles.heroSubtext}>
            {savingsRate.toFixed(0)}% savings rate this month
          </Text>
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryAmount, { color: '#6bcf7f' }]}>+ RM {income.toFixed(2)}</Text>
            <Text style={styles.summaryLabel}>Income</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryAmount, { color: colors.destructive }]}>- RM {expenses.toFixed(2)}</Text>
            <Text style={styles.summaryLabel}>Expenses</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Spending by Category</Text>
        {topCategories.length === 0 ? (
          <Text style={styles.emptyText}>No expense data yet</Text>
        ) : (
          <View style={styles.categoryList}>
            {topCategories.map(([category, amount]) => {
              const percentage = expenses > 0 ? (amount / expenses) * 100 : 0;
              return (
                <View key={category} style={styles.categoryItem}>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{category}</Text>
                    <Text style={styles.categoryAmount}>RM {amount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.categoryBar}>
                    <View style={[styles.categoryFill, { width: `${percentage}%` }]} />
                  </View>
                  <Text style={styles.categoryPercent}>{percentage.toFixed(0)}%</Text>
                </View>
              );
            })}
          </View>
        )}

        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>💡 Rich Dad Insight</Text>
          <Text style={styles.insightText}>
            {savingsRate > 50
              ? "Exceptional savings rate! You're building wealth fast."
              : savingsRate > 20
              ? "Good savings rate. Keep pushing to increase your assets."
              : "Focus on reducing expenses to increase your savings rate."}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  heroCard: { borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16 },
  heroLabel: { fontSize: 14, color: colors.mutedForeground, marginBottom: 8 },
  heroAmount: { fontSize: 36, fontWeight: '700', marginBottom: 4 },
  heroSubtext: { fontSize: 12, color: colors.mutedForeground },
  summary: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  summaryItem: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center' },
  summaryAmount: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  summaryLabel: { fontSize: 12, color: colors.mutedForeground },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 12 },
  categoryList: { backgroundColor: colors.card, borderRadius: 12, padding: 16, gap: 16 },
  categoryItem: { gap: 8 },
  categoryInfo: { flexDirection: 'row', justifyContent: 'space-between' },
  categoryName: { fontSize: 14, color: colors.foreground },
  categoryAmount: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  categoryBar: { height: 6, backgroundColor: colors.muted, borderRadius: 3 },
  categoryFill: { height: 6, backgroundColor: colors.primary, borderRadius: 3 },
  categoryPercent: { fontSize: 12, color: colors.mutedForeground, textAlign: 'right' },
  insightCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginTop: 24 },
  insightTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 8 },
  insightText: { fontSize: 14, color: colors.mutedForeground, lineHeight: 20 },
  emptyText: { color: colors.mutedForeground, textAlign: 'center', marginTop: 20 },
});
```

---

## Task 5: Learn Screen

**Files:** `src/app/(main)/learn.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FolderOpen, Plus } from 'lucide-react-native';
import { colors } from '../../theme';

const MOCK_PROJECTS = [
  { id: '1', name: 'Investing Notes', entries: 12, lastUpdated: '2 hours ago' },
  { id: '2', name: 'Budget Tips', entries: 5, lastUpdated: 'Yesterday' },
];

export default function LearnScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn</Text>
        <Pressable style={styles.addButton}>
          <Plus size={20} color={colors.primary} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Nota Kewangan Peribadi</Text>
        <Text style={styles.heroSubtitle}>2 projects • 17 entries • 3 images</Text>
      </View>

      <Pressable style={styles.newProjectButton}>
        <Plus size={20} color={colors.primary} />
        <Text style={styles.newProjectText}>New Project</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Your Projects</Text>

      {MOCK_PROJECTS.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Belum ada projek</Text>
        </View>
      ) : (
        <ScrollView style={styles.projectList}>
          {MOCK_PROJECTS.map((project) => (
            <Pressable key={project.id} style={styles.projectCard}>
              <View style={styles.projectIcon}>
                <FolderOpen size={24} color={colors.primary} />
              </View>
              <View style={styles.projectInfo}>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectMeta}>{project.entries} entries • {project.lastUpdated}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  addButton: { padding: 8 },
  hero: { backgroundColor: colors.primary, marginHorizontal: 16, borderRadius: 16, padding: 20, marginBottom: 16 },
  heroTitle: { fontSize: 18, fontWeight: '700', color: colors.primaryForeground, marginBottom: 4 },
  heroSubtitle: { fontSize: 12, color: colors.primaryForeground, opacity: 0.8 },
  newProjectButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.card, marginHorizontal: 16, borderRadius: 12, paddingVertical: 14, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.muted, marginBottom: 24 },
  newProjectText: { fontSize: 14, fontWeight: '500', color: colors.primary },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: colors.mutedForeground, marginBottom: 12, paddingHorizontal: 16, textTransform: 'uppercase' },
  projectList: { paddingHorizontal: 16, flex: 1 },
  projectCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 12, gap: 12 },
  projectIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: colors.primary + '20', alignItems: 'center', justifyContent: 'center' },
  projectInfo: { flex: 1 },
  projectName: { fontSize: 16, fontWeight: '500', color: colors.foreground, marginBottom: 4 },
  projectMeta: { fontSize: 12, color: colors.mutedForeground },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 14, color: colors.mutedForeground },
});
```

---

## Task 6: Notifications Screen

**Files:** `src/app/(main)/notifications.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, CheckCheck } from 'lucide-react-native';
import { colors } from '../../theme';

const MOCK_NOTIFICATIONS = [
  { id: '1', type: 'cashflow', emoji: '💎', title: 'Cash Flow Alert', message: 'You reached Rich pattern this month!', time: '2h ago', unread: true },
  { id: '2', type: 'expense', emoji: '💸', title: 'Expense Recorded', message: 'RM 24.50 — Food & Drink saved', time: '5h ago', unread: true },
  { id: '3', type: 'income', emoji: '💰', title: 'Income Received', message: 'RM 3,500 — Salary → Maybank', time: 'Yesterday', unread: false },
  { id: '4', type: 'tabung', emoji: '🐷', title: 'Tabung Reminder', message: 'Tabung Raya — Goal RM 500', time: '2 days ago', unread: false },
];

export default function NotificationsScreen() {
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        <Pressable style={styles.markAllButton}>
          <CheckCheck size={20} color={colors.primary} />
          <Text style={styles.markAllText}>Mark all read</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Today</Text>
        {MOCK_NOTIFICATIONS.filter((n) => n.time === '2h ago' || n.time === '5h ago').map((notification) => (
          <Pressable key={notification.id} style={[styles.notificationCard, notification.unread && styles.notificationUnread]}>
            <Text style={styles.emoji}>{notification.emoji}</Text>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.notificationMessage}>{notification.message}</Text>
              <Text style={styles.notificationTime}>{notification.time}</Text>
            </View>
            {notification.unread && <View style={styles.unreadDot} />}
          </Pressable>
        ))}

        <Text style={styles.sectionTitle}>Earlier</Text>
        {MOCK_NOTIFICATIONS.filter((n) => n.time === 'Yesterday' || n.time === '2 days ago').map((notification) => (
          <Pressable key={notification.id} style={[styles.notificationCard, notification.unread && styles.notificationUnread]}>
            <Text style={styles.emoji}>{notification.emoji}</Text>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.notificationMessage}>{notification.message}</Text>
              <Text style={styles.notificationTime}>{notification.time}</Text>
            </View>
            {notification.unread && <View style={styles.unreadDot} />}
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  badge: { backgroundColor: colors.primary, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 12, fontWeight: '600', color: colors.primaryForeground },
  markAllButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  markAllText: { fontSize: 14, color: colors.primary },
  content: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 12, textTransform: 'uppercase' },
  notificationCard: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 8, gap: 12 },
  notificationUnread: { backgroundColor: colors.card },
  emoji: { fontSize: 24 },
  notificationContent: { flex: 1 },
  notificationTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 2 },
  notificationMessage: { fontSize: 13, color: colors.mutedForeground, marginBottom: 4 },
  notificationTime: { fontSize: 11, color: colors.mutedForeground },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, alignSelf: 'flex-start', marginTop: 4 },
});
```

---

## Task 7: Verify Build

```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

---

## Summary

After Phase 5:
- AccountDetail screen with balance, income/expense stats, transaction history
- TabungDetail with progress circle, stats, top-up/withdraw actions
- NewTabung with template picker, icon/color selection
- Analysis with net savings, category breakdown, Rich Dad insight
- Learn with project list
- Notifications with grouped list

**Next phase:** Phase 6 - Polish (animations, edge cases, empty states)