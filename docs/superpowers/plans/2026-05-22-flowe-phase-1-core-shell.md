# Flowe Phase 1: Core Shell Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the Flowe app shell — navigation, theme, common components, stage machine scaffold

**Architecture:** Stack-based navigation with React Navigation. Dark theme via NativeWind. Stage machine (Auth → Onboarding → App) scaffolded with mock auth state.

**Tech Stack:** Expo SDK 56, React Native 0.85.3, NativeWind v4, React Navigation Stack, Zustand v5, AsyncStorage

---

## File Structure

```
src/
├── app/
│   └── _layout.tsx           # Main navigation container + stage machine
├── components/
│   └── common/
│       ├── Button.tsx        # Primary/Secondary/Tertiary variants
│       ├── Card.tsx          # Rounded card container
│       ├── Input.tsx         # Text input with label + error
│       ├── Modal.tsx         # Bottom sheet modal
│       └── BottomNav.tsx     # 5-tab nav with center FAB
├── stores/
│   └── authStore.ts          # Auth stage + user state
├── types/
│   └── index.ts              # Shared TypeScript types
├── theme/
│   └── index.ts              # Design tokens + NativeWind config
└── utils/
    └── constants.ts          # App constants

App.tsx                       # Entry point → _layout.tsx
tailwind.config.js            # NativeWind configuration
```

---

## Task 1: Install Additional Dependencies

**Files:** `package.json` (modify)

- [ ] **Step 1: Install React Navigation dependencies**

Run in terminal:
```bash
cd C:\Users\jicoo\FloweApp && npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs react-native-reanimated react-native-gesture-handler lucide-react-native react-native-svg
```

Expected: Package manager installs all packages without errors

- [ ] **Step 2: Install Reanimated babel plugin**

Run:
```bash
npm install react-native-worklets
```

Expected: Worklets package installed

- [ ] **Step 3: Verify package.json updated**

Run:
```bash
cat package.json | grep -A 20 '"dependencies"'
```

Expected: All navigation + reanimated packages listed

---

## Task 2: Configure NativeWind

**Files:** `tailwind.config.js` (create), `babel.config.js` (modify)

- [ ] **Step 1: Create tailwind.config.js with Flowe theme**

Create file `C:\Users\jicoo\FloweApp\tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#1a1a1a',
        foreground: '#ffffff',
        card: '#2a2a2a',
        'card-foreground': '#ffffff',
        primary: '#C5FF00',
        'primary-foreground': '#000000',
        secondary: '#3a3a3a',
        'secondary-foreground': '#ffffff',
        muted: '#404040',
        'muted-foreground': '#a0a0a0',
        accent: '#C5FF00',
        'accent-foreground': '#000000',
        destructive: '#ff4444',
        'destructive-foreground': '#ffffff',
        border: 'rgba(255, 255, 255, 0.1)',
        input: '#2a2a2a',
        ring: '#C5FF00',
      },
      borderRadius: {
        lg: '1rem',
        xl: '1.25rem',
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 2: Create babel.config.js with Reanimated preset**

Create file `C:\Users\jicoo\FloweApp\babel.config.js`:
```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: ['react-native-worklets/plugin'],
  };
};
```

- [ ] **Step 3: Create nativewind.d.ts for TypeScript**

Create file `C:\Users\jicoo\FloweApp\nativewind.d.ts`:
```typescript
import 'nativewind';
declare module 'nativewind' {
  export function styled<P>(component: React.ComponentType<P>): React.ComponentType<P>;
}
```

- [ ] **Step 4: Create global CSS for NativeWind**

Create file `C:\Users\jicoo\FloweApp\global.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## Task 3: Set Up Theme and Types

**Files:** `src/theme/index.ts` (create), `src/types/index.ts` (create), `src/utils/constants.ts` (create)

- [ ] **Step 1: Create design tokens in src/theme/index.ts**

Create directory `C:\Users\jicoo\FloweApp\src`:
```bash
mkdir -p src/theme src/types src/utils src/components/common src/stores src/app
```

Create `C:\Users\jicoo\FloweApp\src\theme\index.ts`:
```typescript
export const colors = {
  background: '#1a1a1a',
  foreground: '#ffffff',
  card: '#2a2a2a',
  cardForeground: '#ffffff',
  primary: '#C5FF00',
  primaryForeground: '#000000',
  secondary: '#3a3a3a',
  secondaryForeground: '#ffffff',
  muted: '#404040',
  mutedForeground: '#a0a0a0',
  accent: '#C5FF00',
  accentForeground: '#000000',
  destructive: '#ff4444',
  destructiveForeground: '#ffffff',
  border: 'rgba(255, 255, 255, 0.1)',
  input: '#2a2a2a',
  ring: '#C5FF00',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const borderRadius = {
  md: '0.5rem',
  lg: '1rem',
  xl: '1.25rem',
  full: '9999px',
};

export const typography = {
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    bold: '700',
  },
};
```

- [ ] **Step 2: Create TypeScript types in src/types/index.ts**

Create `C:\Users\jicoo\FloweApp\src\types\index.ts`:
```typescript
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
```

- [ ] **Step 3: Create constants in src/utils/constants.ts**

Create `C:\Users\jicoo\FloweApp\src\utils\constants.ts`:
```typescript
export const CURRENCY = 'RM';
export const CURRENCY_SYMBOL = 'RM ';

export const PIN_LENGTH = 6;

export const TABUNG_ICONS = [
  'piggy', 'coin', 'home', 'gift', 'car', 'rocket',
  'palm', 'building', 'train', 'target',
];

export const TABUNG_COLORS = [
  '#C5FF00', '#00d4ff', '#ff6b6b', '#ffd93d',
  '#6bcf7f', '#ff9f43', '#a55eea', '#8854d0',
];

export const BANK_COLORS: Record<string, string> = {
  maybank: '#C5FF00',
  cimb: '#ff4444',
  public: '#00d4ff',
  rhb: '#6bcf7f',
  hongleong: '#ffd93d',
  ambulatory: '#ff9f43',
  default: '#C5FF00',
};

export const STORAGE_KEYS = {
  AUTH_PIN: 'flowe_pin',
  AUTH_FINGERPRINT: 'flowe_fingerprint',
  USER_NAME: 'flowe_user_name',
  ONBOARDING_DONE: 'flowe_onboarding_done',
  ACCOUNTS: 'flowe_accounts',
  TRANSACTIONS: 'flowe_transactions',
};
```

---

## Task 4: Create Zustand Auth Store

**Files:** `src/stores/authStore.ts` (create)

- [ ] **Step 1: Create auth store with AsyncStorage persistence**

Create `C:\Users\jicoo\FloweApp\src\stores\authStore.ts`:
```typescript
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
```

- [ ] **Step 2: Verify store exports correctly**

Create `C:\Users\jicoo\FloweApp\src\stores\index.ts`:
```typescript
export { useAuthStore } from './authStore';
```

---

## Task 5: Build Common UI Components

**Files:** `src/components/common/Button.tsx`, `src/components/common/Card.tsx`, `src/components/common/Input.tsx`, `src/components/common/Modal.tsx`

- [ ] **Step 1: Create Button component**

Create `C:\Users\jicoo\FloweApp\src\components\common\Button.tsx`:
```typescript
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../theme';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  fullWidth = false,
  style,
}: ButtonProps) {
  const baseStyles: ViewStyle = {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.5 : 1,
  };

  const variantStyles: Record<ButtonVariant, { container: ViewStyle; text: TextStyle }> = {
    primary: {
      container: { backgroundColor: colors.primary },
      text: { color: colors.primaryForeground, fontWeight: '600' },
    },
    secondary: {
      container: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: colors.primary,
      },
      text: { color: colors.primary, fontWeight: '600' },
    },
    tertiary: {
      container: { backgroundColor: 'transparent' },
      text: { color: colors.primary, fontWeight: '500' },
    },
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        baseStyles,
        variantStyles[variant].container,
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      <Text style={[styles.text, variantStyles[variant].text]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
});
```

- [ ] **Step 2: Create Card component**

Create `C:\Users\jicoo\FloweApp\src\components\common\Card.tsx`:
```typescript
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated';
}

export function Card({ children, style, variant = 'default' }: CardProps) {
  return (
    <View
      style={[
        styles.container,
        variant === 'elevated' && styles.elevated,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: 16,
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
```

- [ ] **Step 3: Create Input component**

Create `C:\Users\jicoo\FloweApp\src\components\common\Input.tsx`:
```typescript
import { View, Text, TextInput, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme';

interface InputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  maxLength?: number;
  style?: ViewStyle;
}

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  maxLength,
  style,
}: InputProps) {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        maxLength={maxLength}
        style={[
          styles.input,
          error ? styles.inputError : null,
        ]}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.input,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.foreground,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: colors.destructive,
  },
  error: {
    color: colors.destructive,
    fontSize: 12,
    marginTop: 4,
  },
});
```

- [ ] **Step 4: Create Modal component**

Create `C:\Users\jicoo\FloweApp\src\components\common\Modal.tsx`:
```typescript
import { View, Text, Pressable, StyleSheet, Modal as RNModal } from 'react-native';
import { colors, borderRadius } from '../../theme';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Modal({ visible, onClose, title, children }: ModalProps) {
  return (
    <RNModal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.content}>
          <View style={styles.handle} />
          {title && <Text style={styles.title}>{title}</Text>}
          {children}
        </View>
      </View>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    backgroundColor: colors.card,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: 40,
    maxHeight: '90%',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.muted,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    color: colors.foreground,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
});
```

- [ ] **Step 5: Create components index**

Create `C:\Users\jicoo\FloweApp\src\components\common\index.ts`:
```typescript
export { Button } from './Button';
export { Card } from './Card';
export { Input } from './Input';
export { Modal } from './Modal';
```

---

## Task 6: Build BottomNav Component

**Files:** `src/components/common/BottomNav.tsx` (create)

- [ ] **Step 1: Create BottomNav with 5 tabs and center FAB**

Create `C:\Users\jicoo\FloweApp\src\components\common\BottomNav.tsx`:
```typescript
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Calendar, Plus, DollarSign, Settings } from 'lucide-react-native';
import { colors } from '../../theme';

type TabId = 'home' | 'calendar' | 'cashflow' | 'settings';

interface BottomNavProps {
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
  onAddPress: () => void;
}

const tabs: { id: TabId; icon: typeof Home; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'add', icon: Plus, label: 'Add', isCenter: true },
  { id: 'cashflow', icon: DollarSign, label: 'Cash Flow' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function BottomNav({ currentTab, onTabChange, onAddPress }: BottomNavProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || 16 }]}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;

        if (tab.id === 'add') {
          return (
            <Pressable
              key="add"
              onPress={onAddPress}
              style={styles.centerButton}
            >
              <View style={styles.fab}>
                <Icon size={28} color={colors.primaryForeground} />
              </View>
            </Pressable>
          );
        }

        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            style={styles.tab}
          >
            <Icon
              size={24}
              color={isActive ? colors.primary : colors.mutedForeground}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <Text
              style={[
                styles.label,
                isActive && styles.labelActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
    paddingHorizontal: 8,
    justifyContent: 'space-around',
    alignItems: 'flex-start',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  label: {
    fontSize: 11,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  labelActive: {
    color: colors.primary,
  },
  centerButton: {
    flex: 1,
    alignItems: 'center',
    marginTop: -24,
  },
  fab: {
    backgroundColor: colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
```

- [ ] **Step 2: Update common/index.ts to export BottomNav**

Update `C:\Users\jicoo\FloweApp\src\components\common\index.ts`:
```typescript
export { Button } from './Button';
export { Card } from './Card';
export { Input } from './Input';
export { Modal } from './Modal';
export { BottomNav } from './BottomNav';
```

---

## Task 7: Create App Layout with Navigation

**Files:** `src/app/_layout.tsx` (create)

- [ ] **Step 1: Create main app layout with navigation container**

Create `C:\Users\jicoo\FloweApp\src\app\_layout.tsx`:
```typescript
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../stores';
import { BottomNav } from '../components/common';
import { colors } from '../theme';
import type { AppStage } from '../types';

// Placeholder screens - will be built in later phases
function HomeScreen() {
  return null;
}

function CalendarScreen() {
  return null;
}

function CashFlowScreen() {
  return null;
}

function SettingsScreen() {
  return null;
}

function AuthPlaceholder() {
  return null;
}

function OnboardingPlaceholder() {
  return null;
}

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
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
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AuthSetup" component={AuthPlaceholder} />
    </Stack.Navigator>
  );
}

function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingPlaceholder} />
    </Stack.Navigator>
  );
}

export default function AppLayout() {
  const stage = useAuthStore((s) => s.stage);

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.card,
            text: colors.foreground,
            border: colors.border,
            notification: colors.primary,
          },
          fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '700' },
            heavy: { fontFamily: 'System', fontWeight: '800' },
          },
        }}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {stage === 'auth' && (
            <Stack.Screen name="Auth" component={AuthStack} />
          )}
          {stage === 'onboarding' && (
            <Stack.Screen name="Onboarding" component={OnboardingStack} />
          )}
          {stage === 'app' && (
            <Stack.Screen name="Main" component={MainTabs} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
```

---

## Task 8: Wire Up App Entry Point

**Files:** `App.tsx` (modify)

- [ ] **Step 1: Update App.tsx to use our layout**

Modify `C:\Users\jicoo\FloweApp\App.tsx`:
```typescript
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppLayout from './src/app/_layout';
import './global.css';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppLayout />
      </GestureHandlerRootView>
    </GestureHandlerRootView>
  );
}
```

---

## Task 9: Verify Build

- [ ] **Step 1: Run Expo prebuild to generate native files**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx expo prebuild --clean
```

Expected: Generates `android/` and/or `ios/` directories without errors

- [ ] **Step 2: Run TypeScript check**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

- [ ] **Step 3: Start Expo dev server and verify**

Run:
```bash
cd C:\Users\jicoo\FloweApp && npx expo start
```

Expected: Metro bundler starts without errors, QR code displayed

---

## Commit

- [ ] **Step: Commit Phase 1 work**

Run:
```bash
cd C:\Users\jicoo\FloweApp && git init && git add -A && git commit -m "feat: Phase 1 - Core shell setup

- Install React Navigation, Reanimated, gesture-handler
- Configure NativeWind with dark theme (lime #C5FF00)
- Create theme, types, constants
- Build common UI components: Button, Card, Input, Modal
- Build BottomNav with center FAB
- Create Zustand auth store with AsyncStorage persistence
- Set up navigation container with stage machine (Auth/Onboarding/App)
- Wire App.tsx entry point

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Summary

After Phase 1:
- App shell with navigation running
- Dark theme configured
- Common UI primitives built
- Auth store scaffolded
- Stage machine ready for Phase 2 (Auth flow)

**Next phase:** Phase 2 - Auth Flow (PIN, fingerprint, success animations)