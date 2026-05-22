# Flowe Phase 6: Polish Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement.

**Goal:** Polish Phase 4 & 5 screens — animations, loading states, empty states, error handling, edge cases

**Tech Stack:** React Native Reanimated, React Native Skia, Zustand

---

## Task 1: Add Empty States to All Screens

**Files:** Multiple

### Home Screen Empty State
Add to `src/app/(main)/index.tsx` when no accounts/transactions:
```typescript
// Add after account cards section
{accounts.length === 0 && (
  <View style={styles.emptyState}>
    <Text style={styles.emptyEmoji}>💸</Text>
    <Text style={styles.emptyTitle}>No accounts yet</Text>
    <Text style={styles.emptySubtitle}>Add your first account to get started</Text>
  </View>
)}
```

### Account Detail Empty State
Already has: `No transactions yet`

### Tabung Detail Empty State
Add "Start saving today" CTA when balance is 0.

### Analysis Empty State
Already has: `No expense data yet`

### Learn Empty State
Already has: `Belum ada projek` (Malay for "No projects yet")

### Cash Flow Empty State
Add when no assets/liabilities.

---

## Task 2: Add Loading States

**Files:** Multiple

### Global Loading Component
Create `src/components/common/LoadingSpinner.tsx`:
```typescript
import { View, ActivityIndicator } from 'react-native';
import { colors } from '../../theme';

export function LoadingSpinner({ size = 'large' }: { size?: 'small' | 'large' }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
}
```

### Add to Screens
- AccountDetail: Loading while fetching account
- TabungDetail: Loading while fetching tabung
- Analysis: Loading while computing stats
- NewTabung: Loading while creating

---

## Task 3: Add Input Validation

**Files:** `src/app/(main)/tabung/new.tsx`, `src/app/(main)/add-transaction.tsx`

### NewTabung Validation
```typescript
const [errors, setErrors] = useState<{ name?: string; target?: string }>({});

const validate = () => {
  const newErrors: typeof errors = {};
  if (!name.trim()) newErrors.name = 'Name is required';
  if (!target || parseFloat(target) <= 0) newErrors.target = 'Enter a valid amount';
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleCreate = () => {
  if (!validate()) return;
  // ...create logic
};
```

### AddTransaction Validation
- Amount: required, must be > 0
- Name: required
- Category: required
- Account: required

---

## Task 4: Add Reanimated Animations

**Files:** `src/app/(main)/tabung/[id].tsx`

### Tabung Progress Animation
```typescript
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const progress = useSharedValue(0);

useEffect(() => {
  progress.value = withSpring(Math.min((tabung.balance / tabung.target) * 100, 100), {
    damping: 15,
    stiffness: 100,
  });
}, [tabung.balance]);

const animatedBarStyle = useAnimatedStyle(() => ({
  width: `${progress.value}%`,
}));
```

---

## Task 5: Add Error Boundaries

**Files:** `src/app/_layout.tsx`

### Error Boundary Component
```typescript
import { Component, ReactNode } from 'react';
import { View, Text, Pressable } from 'react-native';

interface Props { children: ReactNode }
interface State { hasError: boolean; error?: Error }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
          <Pressable style={styles.retryButton} onPress={() => this.setState({ hasError: false })}>
            <Text style={styles.retryText}>Try Again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}
```

---

## Task 6: Edge Case Handling

**Files:** Multiple

### Tabung Division by Zero
In `TabungDetail`, handle `daysLeft === 0`:
```typescript
const weeklyNeeded = daysLeft > 0 ? remaining / (daysLeft / 7) : remaining;
```

### Analysis Division by Zero
Already handled: `income > 0 ? (netSavings / income) * 100 : 0`

### Negative Balance Display
In `AccountDetail`, show negative balances in red:
```typescript
<Text style={[styles.balanceAmount, account.balance < 0 && { color: colors.destructive }]}>
```

### Transaction Amount Formatting
Use `toLocaleString` for large numbers:
```typescript
// Instead of: RM {amount.toFixed(2)}
// Use: RM {amount.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
```

---

## Task 7: Verify Build

```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

---

## Summary

After Phase 6:
- All screens have empty/loading states
- Form inputs have validation with error messages
- Tabung progress animates with Reanimated spring
- Error boundary catches runtime errors
- Edge cases handled (division by zero, negative balances, large numbers)

**Next phase:** Phase 7 - Settings Sub-screens (AccountSettings, ChangePIN, SecuritySettings, etc.)