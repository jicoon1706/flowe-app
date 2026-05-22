# Flowe Frontend Design Specification

**Date**: 2026-05-22
**Project**: Flowe - Personal Finance App
**Target**: React Native (Expo) + Supabase (backend later)
**Inspiration**: Rich Dad Poor Dad - Dark theme, lime accent `#C5FF00`

---

## 1. Architecture Overview

### Directory Structure

```
src/
├── app/                    # Screen components (pages/routes)
├── components/
│   ├── common/             # Reusable: Button, Card, Input, Modal, BottomNav
│   ├── auth/               # AuthSetup flow components
│   ├── onboarding/         # Onboarding flow components
│   ├── home/               # Home sub-screens
│   ├── cashflow/           # Cash flow screens
│   └── settings/           # Settings sub-screens
├── stores/                 # Zustand stores (auth, accounts, transactions, etc.)
├── services/               # Data layer (mock implementations, swappable later)
├── types/                  # TypeScript interfaces
├── theme/                  # NativeWind config: colors, typography, spacing
└── utils/                  # Helpers: formatters, validators, constants
```

### Tech Stack

| Category | Choice | Notes |
|---|---|---|
| Framework | React Native (Expo SDK 56) | |
| Styling | NativeWind + Tailwind v3 | Dark theme, lime accent |
| Navigation | React Navigation Stack | Modal for AddTransaction, stack for screens |
| State | Zustand v5 | Already in package.json |
| Persistence | AsyncStorage | Mock data now, Supabase later |
| Animations | React Native Reanimated v3 | Success states, PIN shake, Tabung progress |
| Icons | Lucide React Native | Matches prototype |
| Date handling | date-fns | Already in package.json |

---

## 2. App Stage Machine

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    Auth     │ ──▶ │  Onboarding │ ──▶ │    App      │
│ PIN + Bio   │     │ Name+Accts  │     │  Tab Nav    │
└─────────────┘     └─────────────┘     └─────────────┘
```

- **Auth**: Supabase Auth (email/password or anonymous) + local PIN/fingerprint
- **Onboarding**: One-time name + account creation
- **App**: Full main app with bottom tab navigation

### Entry Point

`App.tsx` → `src/app/_layout.tsx` (React Navigation)

---

## 3. UI Components (Common Layer)

### Core Components to Build

| Component | Purpose |
|---|---|
| `Button` | Primary (lime fill), Secondary (outline), Tertiary (text) |
| `Card` | Rounded-2xl, dark card background, shadow |
| `Input` | Dark input field with label, error state |
| `Modal` | Bottom sheet style, slide-up animation |
| `BottomNav` | 5 tabs: Home, Calendar, + (FAB center), Cash Flow, Settings |
| `PINPad` | 3x4 numpad, 6-dot indicator, shake animation |
| `ChipSelect` | Category/account type selection chips |
| `ProgressCircle` | Animated Tabung progress ring |
| `AffirmationCard` | Gradient card with quote, heart toggle, share |

### Design Tokens

```css
/* Colors */
--background: #1a1a1a
--foreground: #ffffff
--card: #2a2a2a
--primary: #C5FF00        /* Lime accent */
--primary-foreground: #000000
--secondary: #3a3a3a
--muted: #404040
--muted-foreground: #a0a0a0
--destructive: #ff4444
--border: rgba(255,255,255,0.1)

/* Spacing */
--radius-lg: 1rem (16px)
--radius-xl: 1.25rem (20px)

/* Typography */
--font-size-base: 16px
--font-weight-medium: 500
--font-weight-normal: 400
```

---

## 4. Navigation Structure

### Stack-based with Modal

```
RootStack
├── AuthStack
│   └── AuthSetup (PIN → Confirm → Fingerprint → Success)
├── OnboardingStack
│   └── Onboarding (Name → Accounts → Done)
└── MainStack (after auth)
    ├── MainTabs (Bottom Tab Navigator)
    │   ├── Home
    │   ├── Calendar
    │   ├── AddTransaction (modal, not tab)
    │   ├── CashFlow
    │   └── Settings
    ├── AccountDetail (push)
    ├── TabungDetail (push)
    ├── NewTabung (push)
    ├── Analysis (push)
    ├── Learn (push)
    ├── Notifications (push)
    └── SettingsStack
        ├── AccountSettings
        ├── ChangePIN
        ├── SecuritySettings
        ├── NotificationsSettings
        ├── CategoriesSettings
        ├── RecurringPaymentsSettings
        ├── AffirmationsSettings
        └── DataSettings
```

### AddTransaction Modal

- Opens from: FAB center button, Home quick action, Calendar day tap, AccountDetail
- Full-screen bottom sheet with slide-up animation
- Tabs: Expense | Income | Transfer

---

## 5. State Management (Zustand)

### Store Structure

```typescript
// stores/authStore.ts
interface AuthState {
  stage: 'auth' | 'onboarding' | 'app';
  isAuthenticated: boolean;
  pin: string | null;
  fingerprintEnabled: boolean;
  name: string | null;
  login: () => void;
  logout: () => void;
}

// stores/accountStore.ts
interface Account {
  id: string;
  type: 'bank' | 'tabung' | 'wallet' | 'investment';
  name: string;
  balance: number;
  // type-specific fields...
}

// stores/transactionStore.ts
interface Transaction {
  id: string;
  type: 'expense' | 'income' | 'transfer';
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

// stores/cashFlowStore.ts
interface Asset {
  id: string;
  name: string;
  currentValue: number;
  monthlyIncome: number;
  interestRate?: number;
}

interface Liability {
  id: string;
  name: string;
  amountOwed: number;
  monthlyPayment: number;
  interestRate: number;
}
```

### AsyncStorage Persistence

Each store persists key fields to AsyncStorage on change:
- `authStore` → PIN hash, fingerprint flag, user name
- `accountStore` → accounts array
- `transactionStore` → transactions array

---

## 6. Data Layer (Mock First)

### Service Pattern

```typescript
// services/accountService.ts
export const accountService = {
  getAll: () => Promise<Account[]>,
  create: (data: CreateAccountDto) => Promise<Account>,
  update: (id: string, data: Partial<Account>) => Promise<Account>,
  delete: (id: string) => Promise<void>,
};
```

### Mock Implementation

```typescript
// services/mock/accountMock.ts
// Seed with 3-5 realistic accounts, 10-15 transactions
// All CRUD operations update local Zustand store + AsyncStorage
```

### Migration Path

When Supabase is ready:
1. Create Supabase client in `services/supabase.ts`
2. Replace mock implementations with real API calls
3. Update store subscriptions to listen to Supabase real-time events

---

## 7. Animation Specifications

### PIN Screen (Auth)

- **Shake**: translateX([-10, 10, -10, 0]) over 300ms with easing
- **Error**: red border + message fade in
- **Auto-advance**: 250ms delay after 6 digits

### Success Screen (Auth)

- Checkmark scale: 0 → 1 with spring (damping: 10, stiffness: 100)
- Glow rings: 2 expanding circles, opacity 1 → 0, 800ms delay between

### Tabung Progress Circle

- Animated stroke-dashoffset (SVG circle)
- Spring animation on value change
- Emoji bounce on completion

### Cash Flow Diagram

- Money dots: translateX animation along SVG path
- Loop: 2s duration, infinite repeat
- 3 variants: Poor, Middle, Rich patterns

---

## 8. Screen Inventory

### Phase 1: Auth (4 screens)
1. Welcome - logo, feature pills, Get Started button
2. Create PIN - 6-dot indicator, numpad
3. Confirm PIN - same numpad, mismatch shake
4. Fingerprint - pulsing icon, enable/skip
5. Success - checkmark + glow, summary card

### Phase 2: Onboarding (3 screens)
1. Name input - wave illustration, text input
2. Account setup - Bank/Tabung/Wallet forms, chips
3. Done - celebration, welcome message

### Phase 3: Main App (5 tabs + modal)
1. Home - greeting, affirmation, balance, accounts, shortcuts, recent
2. Calendar - month grid, day list, transaction dots
3. AddTransaction (modal) - Expense/Income/Transfer tabs
4. CashFlow - badge, statement, balance sheet, diagram
5. Settings - groups, profile card

### Phase 4: Home Sub-screens
- AccountDetail - balance, income/expense, history
- TabungDetail - progress, top-up, withdraw, edit
- NewTabung - template picker, form, success
- Analysis - charts, category breakdown, insights
- Learn - projects, entries, images
- Notifications - grouped list, mark read, delete

### Phase 5: Settings Sub-screens
- AccountSettings - avatar, name, financial identity
- ChangePIN - current → new → confirm
- SecuritySettings - fingerprint toggle, auto-lock
- NotificationsSettings - per-type toggles
- CategoriesSettings - expense/income categories
- RecurringPaymentsSettings - list with edit/pause/delete
- AffirmationsSettings - show on home, daily reminder
- DataSettings - export, reset app

---

## 9. Implementation Phases

### Phase 1: Core Shell
- [ ] Install React Navigation + dependencies
- [ ] Configure NativeWind with dark theme
- [ ] Build: Button, Card, Input, Modal primitives
- [ ] Build: BottomNav with center FAB
- [ ] App entry with stage machine scaffold

### Phase 2: Auth Flow
- [ ] PIN pad component with shake animation
- [ ] Auth store with AsyncStorage
- [ ] Auth setup screen flow (4 steps)
- [ ] Success animation with Reanimated
- [ ] Fingerprint enrollment (expo-local-authentication)

### Phase 3: Onboarding Flow
- [ ] Name input screen
- [ ] Account type selector
- [ ] Bank form, Tabung form, Wallet form
- [ ] Account store with persistence
- [ ] Done celebration screen

### Phase 4: Main App
- [ ] Tab navigator setup
- [ ] Home screen: greeting, affirmation card, balance, shortcuts
- [ ] Calendar screen with month grid
- [ ] AddTransaction modal
- [ ] CashFlow screen with diagram
- [ ] Settings screen

### Phase 5: Home Sub-screens
- [ ] AccountDetail
- [ ] TabungDetail with top-up/withdraw
- [ ] NewTabung with template picker
- [ ] Analysis with charts
- [ ] Learn with projects/entries
- [ ] Notifications

### Phase 6: Polish
- [ ] All animations (Reanimated)
- [ ] Loading states, empty states
- [ ] Error handling
- [ ] Edge cases (validation, bounds)

---

## 10. Dependencies to Add

```json
{
  "@react-navigation/native": "^7.x",
  "@react-navigation/stack": "^7.x",
  "@react-navigation/bottom-tabs": "^7.x",
  "react-native-reanimated": "^4.0.0",
  "react-native-worklets": "latest",
  "react-native-gesture-handler": "latest",
  "react-native-safe-area-context": "~5.7.0",
  "react-native-screens": "4.25.1",
  "lucide-react-native": "latest",
  "react-native-svg": "latest"
}
```

Note: Expo SDK 56 already includes `react-native-screens` and `react-native-safe-area-context`.

---

*Design validated: 2026-05-22*