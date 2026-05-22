# Flowe Phase 7: Settings Sub-screens Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement.

**Goal:** Build settings sub-screens — AccountSettings, ChangePIN, SecuritySettings, NotificationsSettings, CategoriesSettings, DataSettings

**Tech Stack:** React Navigation Stack, Zustand

---

## Task 1: Account Settings Screen

**Files:** `src/app/(main)/settings/account.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Camera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../theme';
import { useAuthStore } from '../../../stores';

export default function AccountSettingsScreen() {
  const navigation = useNavigation();
  const name = useAuthStore((s) => s.name);
  const stage = useAuthStore((s) => s.stage);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Account</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name?.charAt(0).toUpperCase() || '?'}</Text>
          </View>
          <Pressable style={styles.cameraButton}>
            <Camera size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{name || 'Not set'}</Text>
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <Text style={styles.label}>Financial Identity</Text>
            <Text style={styles.value}>Rich Dad</Text>
          </View>
        </View>

        <Pressable style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  avatarSection: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 32, fontWeight: '700', color: colors.primaryForeground },
  cameraButton: { position: 'absolute', bottom: 0, right: '50%', transform: [{ translateX: 40 }], backgroundColor: colors.card, padding: 8, borderRadius: 20 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  label: { fontSize: 14, color: colors.foreground },
  value: { fontSize: 14, color: colors.mutedForeground },
  signOutButton: { backgroundColor: colors.destructive + '20', borderRadius: 12, padding: 16, alignItems: 'center' },
  signOutText: { fontSize: 16, fontWeight: '600', color: colors.destructive },
});
```

---

## Task 2: Change PIN Screen

**Files:** `src/app/(main)/settings/change-pin.tsx` (create)

```typescript
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../../theme';
import { useAuthStore } from '../../../stores';

export default function ChangePINScreen() {
  const navigation = useNavigation();
  const [step, setStep] = useState<'current' | 'new' | 'confirm'>('current');
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');

  const handleComplete = () => {
    if (step === 'current') {
      if (currentPin.length === 6) {
        setStep('new');
        setError('');
      }
    } else if (step === 'new') {
      if (newPin.length === 6) {
        setStep('confirm');
        setError('');
      }
    } else {
      if (confirmPin === newPin) {
        // Save new PIN
        navigation.goBack();
      } else {
        setError('PINs do not match');
        setConfirmPin('');
      }
    }
  };

  const renderDots = (pin: string) => (
    <View style={styles.dots}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <View key={i} style={[styles.dot, pin.length > i && styles.dotFilled]} />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Change PIN</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.stepTitle}>
          {step === 'current' ? 'Enter Current PIN' : step === 'new' ? 'Enter New PIN' : 'Confirm New PIN'}
        </Text>
        {renderDots(step === 'current' ? currentPin : step === 'new' ? newPin : confirmPin)}
        {error && <Text style={styles.error}>{error}</Text>}

        <View style={styles.numpad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((key, i) => (
            <Pressable
              key={i}
              style={[styles.key, key === '' && styles.keyEmpty]}
              onPress={() => {
                if (key === 'del') {
                  if (step === 'current') setCurrentPin((p) => p.slice(0, -1));
                  else if (step === 'new') setNewPin((p) => p.slice(0, -1));
                  else setConfirmPin((p) => p.slice(0, -1));
                } else if (key !== '') {
                  const current = step === 'current' ? currentPin : step === 'new' ? newPin : confirmPin;
                  if (current.length < 6) {
                    if (step === 'current') setCurrentPin((p) => p + key);
                    else if (step === 'new') setNewPin((p) => p + key);
                    else setConfirmPin((p) => p + key);
                  }
                  if ((step === 'current' ? currentPin.length : step === 'new' ? newPin.length : confirmPin.length) === 5) {
                    setTimeout(handleComplete, 100);
                  }
                }
              }}
            >
              {key === 'del' ? <Text style={styles.keyText}>⌫</Text> : key !== '' && <Text style={styles.keyText}>{key}</Text>}
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { flex: 1, alignItems: 'center', padding: 24 },
  stepTitle: { fontSize: 20, fontWeight: '600', color: colors.foreground, marginBottom: 32 },
  dots: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.mutedForeground },
  dotFilled: { backgroundColor: colors.primary, borderColor: colors.primary },
  error: { color: colors.destructive, fontSize: 14, marginBottom: 16 },
  numpad: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: 280, gap: 16 },
  key: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  keyEmpty: { backgroundColor: 'transparent' },
  keyText: { fontSize: 28, fontWeight: '500', color: colors.foreground },
});
```

---

## Task 3: Security Settings Screen

**Files:** `src/app/(main)/settings/security.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { colors } from '../../../theme';
import { useAuthStore } from '../../../stores';

export default function SecuritySettingsScreen() {
  const navigation = useNavigation();
  const fingerprintEnabled = useAuthStore((s) => s.fingerprintEnabled);
  const setFingerprintEnabled = useAuthStore((s) => s.setFingerprintEnabled);
  const [autoLock, setAutoLock] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Security</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>AUTHENTICATION</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Fingerprint Unlock</Text>
              <Text style={styles.description}>Use fingerprint instead of PIN</Text>
            </View>
            <Switch
              value={fingerprintEnabled}
              onValueChange={setFingerprintEnabled}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={fingerprintEnabled ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Auto-Lock</Text>
              <Text style={styles.description}>Lock app when backgrounded</Text>
            </View>
            <Switch
              value={autoLock}
              onValueChange={setAutoLock}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={autoLock ? colors.primary : colors.mutedForeground}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>PIN</Text>
        <Pressable style={styles.card} onPress={() => navigation.navigate('ChangePIN' as never)}>
          <View style={styles.row}>
            <Text style={styles.label}>Change PIN</Text>
            <ChevronRight size={20} color={colors.mutedForeground} />
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 8, marginTop: 16 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  rowLeft: { flex: 1 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  description: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
});
```

---

## Task 4: Notifications Settings Screen

**Files:** `src/app/(main)/settings/notifications.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { colors } from '../../../theme';

export default function NotificationsSettingsScreen() {
  const navigation = useNavigation();
  const [settings, setSettings] = useState({
    cashflow: true,
    expense: true,
    income: true,
    tabung: true,
    weekly: true,
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>ALERTS</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Cash Flow</Text>
              <Text style={styles.description}>Rich/Poor pattern alerts</Text>
            </View>
            <Switch
              value={settings.cashflow}
              onValueChange={(v) => setSettings((s) => ({ ...s, cashflow: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.cashflow ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Expenses</Text>
              <Text style={styles.description}>When transactions are recorded</Text>
            </View>
            <Switch
              value={settings.expense}
              onValueChange={(v) => setSettings((s) => ({ ...s, expense: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.expense ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Income</Text>
              <Text style={styles.description}>When money comes in</Text>
            </View>
            <Switch
              value={settings.income}
              onValueChange={(v) => setSettings((s) => ({ ...s, income: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.income ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Tabung Reminders</Text>
              <Text style={styles.description}>Weekly savings reminders</Text>
            </View>
            <Switch
              value={settings.tabung}
              onValueChange={(v) => setSettings((s) => ({ ...s, tabung: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.tabung ? colors.primary : colors.mutedForeground}
            />
          </View>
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
  content: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 8, marginTop: 16 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  rowLeft: { flex: 1 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  description: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
});
```

---

## Task 5: Categories Settings Screen

**Files:** `src/app/(main)/settings/categories.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../theme';

const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Entertainment', 'Health', 'Others'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Gift', 'Others'];

export default function CategoriesSettingsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Categories</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>EXPENSES</Text>
        <View style={styles.card}>
          {EXPENSE_CATEGORIES.map((cat, i) => (
            <View key={cat} style={[styles.row, i < EXPENSE_CATEGORIES.length - 1 && styles.rowBorder]}>
              <Text style={styles.label}>{cat}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.addButton}>
          <Plus size={20} color={colors.primary} />
          <Text style={styles.addText}>Add Category</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>INCOME</Text>
        <View style={styles.card}>
          {INCOME_CATEGORIES.map((cat, i) => (
            <View key={cat} style={[styles.row, i < INCOME_CATEGORIES.length - 1 && styles.rowBorder]}>
              <Text style={styles.label}>{cat}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.addButton}>
          <Plus size={20} color={colors.primary} />
          <Text style={styles.addText}>Add Category</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 8, marginTop: 16 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { fontSize: 14, color: colors.foreground },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, borderWidth: 1, borderColor: colors.muted, borderRadius: 12, borderStyle: 'dashed', marginBottom: 24 },
  addText: { fontSize: 14, color: colors.primary, fontWeight: '500' },
});
```

---

## Task 6: Data Settings Screen

**Files:** `src/app/(main)/settings/data.tsx` (create)

```typescript
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Download, Trash2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../theme';
import { useAccountStore, useTransactionStore } from '../../../stores';

export default function DataSettingsScreen() {
  const navigation = useNavigation();
  const clearAccounts = useAccountStore((s) => s.clearAccounts);
  const clearTransactions = useTransactionStore((s) => s.clearTransactions);

  const handleExport = () => {
    Alert.alert('Export Data', 'Your data will be exported as JSON.');
  };

  const handleReset = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete all your accounts, transactions, and settings. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            clearAccounts();
            clearTransactions();
            navigation.navigate('Settings' as never);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Data</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>EXPORT</Text>
        <Pressable style={styles.card} onPress={handleExport}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Download size={20} color={colors.foreground} />
              <Text style={styles.label}>Export Data</Text>
            </View>
            <Text style={styles.description}>Download as JSON</Text>
          </View>
        </Pressable>

        <Text style={styles.sectionTitle}>DANGER ZONE</Text>
        <Pressable style={[styles.card, styles.dangerCard]} onPress={handleReset}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Trash2 size={20} color={colors.destructive} />
              <Text style={[styles.label, { color: colors.destructive }]}>Reset All Data</Text>
            </View>
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 8, marginTop: 16 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 8 },
  dangerCard: { borderWidth: 1, borderColor: colors.destructive + '40' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  description: { fontSize: 12, color: colors.mutedForeground },
});
```

---

## Task 7: Update Settings Screen Navigation

**Files:** `src/app/(main)/settings.tsx` (update)

Add navigation to new settings screens.

---

## Task 8: Verify Build

```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

---

## Summary

After Phase 7:
- AccountSettings with avatar, name, identity
- ChangePIN with numpad flow
- SecuritySettings with fingerprint & auto-lock toggles
- NotificationsSettings with per-type toggles
- CategoriesSettings with expense/income categories
- DataSettings with export & reset

**Next phase:** Phase 8 - Connect screens with navigation, add FAB/modal integration