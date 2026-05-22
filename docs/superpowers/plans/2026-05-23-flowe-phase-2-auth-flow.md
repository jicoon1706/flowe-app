# Flowe Phase 2: Auth Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete authentication flow — PIN creation, confirmation, fingerprint enrollment, and success animation

**Architecture:** Stack-based auth screens with React Navigation. PIN pad uses React Native Reanimated for shake animation. Fingerprint uses expo-local-authentication.

**Tech Stack:** React Native Reanimated v4, expo-local-authentication, expo-secure-store

---

## File Structure

```
src/
├── app/auth/
│   ├── _layout.tsx           # Auth stack navigator
│   ├── index.tsx              # Welcome screen
│   ├── create-pin.tsx         # Create PIN screen
│   ├── confirm-pin.tsx        # Confirm PIN screen
│   ├── fingerprint.tsx        # Fingerprint enrollment screen
│   └── success.tsx            # Success screen
├── components/auth/
│   ├── PINPad.tsx              # 3x4 numpad with 6-dot indicator
│   ├── PINDots.tsx            # 6 PIN dots indicator
│   └── FingerprintIcon.tsx    # Animated fingerprint icon
├── stores/
│   └── authStore.ts           # Updated with PIN actions
└── utils/
    └── crypto.ts              # PIN hashing utility
```

---

## Task 1: Install Expo Auth Dependencies

**Files:** `package.json` (modify)

- [ ] **Step 1: Install expo-local-authentication and expo-secure-store**

Run in terminal:
```bash
cd C:\Users\jicoo\FloweApp && npm install expo-local-authentication expo-secure-store
```

Expected: Both packages install without errors

---

## Task 2: Create PIN Utility Functions

**Files:** `src/utils/crypto.ts` (create)

- [ ] **Step 1: Create PIN hashing utility**

Create `C:\Users\jicoo\FloweApp\src\utils\crypto.ts`:
```typescript
import * as Crypto from 'expo-crypto';

export async function hashPIN(pin: string): Promise<string> {
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    pin
  );
  return hash;
}

export function generateMockHash(pin: string): string {
  // Mock hash for development - in production, hashPIN uses real SHA-256
  return `mock_hash_${pin}`;
}
```

---

## Task 3: Build PIN Components

**Files:** `src/components/auth/PINDots.tsx` (create), `src/components/auth/PINPad.tsx` (create), `src/components/auth/FingerprintIcon.tsx` (create)

- [ ] **Step 1: Create PINDots component (6-dot indicator)**

Create `C:\Users\jicoo\FloweApp\src\components\auth\PINDots.tsx`:
```typescript
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface PINDotsProps {
  length: number;
  filled: number;
  error?: boolean;
}

export function PINDots({ length, filled, error }: PINDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i < filled && styles.dotFilled,
            error && styles.dotError,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 16,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.mutedForeground,
    backgroundColor: 'transparent',
  },
  dotFilled: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dotError: {
    borderColor: colors.destructive,
    backgroundColor: colors.destructive,
  },
});
```

- [ ] **Step 2: Create PINPad component (3x4 numpad)**

Create `C:\Users\jicoo\FloweApp\src\components\auth\PINPad.tsx`:
```typescript
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface PINPadProps {
  onDigit: (digit: string) => void;
  onDelete: () => void;
  disabled?: boolean;
}

export function PINPad({ onDigit, onDelete, disabled }: PINPadProps) {
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete'],
  ];

  return (
    <View style={styles.container}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key, keyIndex) => {
            if (key === '') {
              return <View key={keyIndex} style={styles.emptyKey} />;
            }

            if (key === 'delete') {
              return (
                <Pressable
                  key={keyIndex}
                  onPress={onDelete}
                  disabled={disabled}
                  style={({ pressed }) => [
                    styles.key,
                    pressed && styles.keyPressed,
                    disabled && styles.keyDisabled,
                  ]}
                >
                  <Text style={styles.deleteText}>⌫</Text>
                </Pressable>
              );
            }

            return (
              <Pressable
                key={keyIndex}
                onPress={() => onDigit(key)}
                disabled={disabled}
                style={({ pressed }) => [
                  styles.key,
                  pressed && styles.keyPressed,
                  disabled && styles.keyDisabled,
                ]}
              >
                <Text style={styles.keyText}>{key}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  key: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyPressed: {
    backgroundColor: colors.muted,
  },
  keyDisabled: {
    opacity: 0.5,
  },
  emptyKey: {
    width: 72,
    height: 72,
  },
  keyText: {
    fontSize: 28,
    fontWeight: '500',
    color: colors.foreground,
  },
  deleteText: {
    fontSize: 24,
    color: colors.foreground,
  },
});
```

- [ ] **Step 3: Create FingerprintIcon component with pulse animation**

Create `C:\Users\jicoo\FloweApp\src\components\auth\FingerprintIcon.tsx`:
```typescript
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '../../theme';

interface FingerprintIconProps {
  size?: number;
  scanning?: boolean;
}

export function FingerprintIcon({ size = 80, scanning }: FingerprintIconProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  if (scanning) {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.6, { duration: 800 })
      ),
      -1,
      true
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, { width: size, height: size }, animatedStyle]}>
      <View style={[styles.icon, { width: size, height: size, borderRadius: size / 2 }]}>
        <View style={styles.fingerprint}>
          {[0, 1, 2, 3].map((i) => (
            <View
              key={i}
              style={[
                styles.ring,
                {
                  width: size * (0.3 + i * 0.15),
                  height: size * (0.3 + i * 0.15),
                  borderRadius: size * (0.15 + i * 0.075),
                  borderWidth: 3,
                },
              ]}
            />
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fingerprint: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderColor: colors.primary,
  },
});
```

- [ ] **Step 4: Create components index**

Create `C:\Users\jicoo\FloweApp\src\components\auth\index.ts`:
```typescript
export { PINDots } from './PINDots';
export { PINPad } from './PINPad';
export { FingerprintIcon } from './FingerprintIcon';
```

---

## Task 4: Build Auth Screens

**Files:** `src/app/auth/_layout.tsx`, `src/app/auth/index.tsx`, `src/app/auth/create-pin.tsx`, `src/app/auth/confirm-pin.tsx`, `src/app/auth/fingerprint.tsx`, `src/app/auth/success.tsx`

- [ ] **Step 1: Create Welcome screen (src/app/auth/index.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\auth\index.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/common';
import { colors } from '../../theme';

type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: undefined;
  Fingerprint: undefined;
  Success: undefined;
};

export default function WelcomeScreen() {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList, 'Welcome'>>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>💰</Text>
          </View>
        </View>

        <Text style={styles.title}>Flowe</Text>

        <View style={styles.pills}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>Track income & expenses effortlessly</Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillText}>Build assets like the rich do</Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillText}>Achieve financial freedom</Text>
          </View>
        </View>

        <Text style={styles.attribution}>Inspired by Rich Dad Poor Dad</Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('CreatePIN')}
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
  logoContainer: {
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 48,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: 32,
  },
  pills: {
    gap: 12,
    marginBottom: 32,
  },
  pill: {
    backgroundColor: colors.card,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  pillText: {
    color: colors.foreground,
    fontSize: 14,
    textAlign: 'center',
  },
  attribution: {
    color: colors.mutedForeground,
    fontSize: 12,
    fontStyle: 'italic',
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
});
```

- [ ] **Step 2: Create CreatePIN screen with shake animation (src/app/auth/create-pin.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\auth\create-pin.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { useState, useEffect } from 'react';
import { PINDots, PINPad } from '../../components/auth';
import { colors } from '../../theme';
import { PIN_LENGTH } from '../../utils/constants';
import { useAuthStore } from '../../stores';

type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
  Fingerprint: undefined;
  Success: undefined;
};

export default function CreatePINScreen() {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList, 'CreatePIN'>>();
  const setPin = useAuthStore((s) => s.setPin);
  const [pin, setPinValue] = useState('');
  const [error, setError] = useState(false);
  const shakeX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  const triggerShake = () => {
    shakeX.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const handleDigit = (digit: string) => {
    if (pin.length < PIN_LENGTH) {
      const newPin = pin + digit;
      setPinValue(newPin);

      if (newPin.length === PIN_LENGTH) {
        setTimeout(() => {
          navigation.navigate('ConfirmPIN', { pin: newPin });
        }, 250);
      }
    }
  };

  const handleDelete = () => {
    setPinValue((prev) => prev.slice(0, -1));
    setError(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.shield}>
            <Text style={styles.shieldText}>🛡️</Text>
          </View>
          <Text style={styles.title}>Create Your PIN</Text>
          <Text style={styles.subtitle}>Enter a 6-digit PIN to secure your wallet</Text>
        </View>

        <Animated.View style={[styles.dotsContainer, animatedStyle]}>
          <PINDots length={PIN_LENGTH} filled={pin.length} error={error} />
        </Animated.View>

        {error && <Text style={styles.errorText}>PINs don't match. Try again.</Text>}
      </View>

      <View style={styles.footer}>
        <PINPad onDigit={handleDigit} onDelete={handleDelete} />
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
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  shield: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  shieldText: {
    fontSize: 28,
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
    textAlign: 'center',
  },
  dotsContainer: {
    marginBottom: 16,
  },
  errorText: {
    color: colors.destructive,
    fontSize: 14,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 48,
    paddingBottom: 40,
  },
});
```

- [ ] **Step 3: Create ConfirmPIN screen (src/app/auth/confirm-pin.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\auth\confirm-pin.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useState } from 'react';
import { PINDots, PINPad } from '../../components/auth';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { PIN_LENGTH } from '../../utils/constants';

type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
  Fingerprint: undefined;
  Success: undefined;
};

export default function ConfirmPINScreen() {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList, 'ConfirmPIN'>>();
  const route = useRoute<RouteProp<AuthStackParamList, 'ConfirmPIN'>>();
  const { pin: originalPin } = route.params;

  const [pin, setPinValue] = useState('');
  const [error, setError] = useState(false);
  const shakeX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  const triggerShake = () => {
    shakeX.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const handleDigit = (digit: string) => {
    if (pin.length < PIN_LENGTH) {
      const newPin = pin + digit;
      setPinValue(newPin);

      if (newPin.length === PIN_LENGTH) {
        if (newPin === originalPin) {
          setTimeout(() => {
            navigation.navigate('Fingerprint');
          }, 250);
        } else {
          setError(true);
          triggerShake();
          setTimeout(() => {
            setPinValue('');
            setError(false);
          }, 700);
        }
      }
    }
  };

  const handleDelete = () => {
    setPinValue((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Confirm Your PIN</Text>
          <Text style={styles.subtitle}>Re-enter your PIN to confirm</Text>
        </View>

        <Animated.View style={[styles.dotsContainer, animatedStyle]}>
          <PINDots length={PIN_LENGTH} filled={pin.length} error={error} />
        </Animated.View>

        {error && <Text style={styles.errorText}>PINs don't match. Try again.</Text>}

        <Button
          title="← Choose a different PIN"
          onPress={handleGoBack}
          variant="tertiary"
        />
      </View>

      <View style={styles.footer}>
        <PINPad onDigit={handleDigit} onDelete={handleDelete} />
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
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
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
    textAlign: 'center',
  },
  dotsContainer: {
    marginBottom: 16,
  },
  errorText: {
    color: colors.destructive,
    fontSize: 14,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 48,
    paddingBottom: 40,
  },
});
```

- [ ] **Step 4: Create Fingerprint screen (src/app/auth/fingerprint.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\auth\fingerprint.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import { FingerprintIcon } from '../../components/auth';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
  Fingerprint: undefined;
  Success: undefined;
};

export default function FingerprintScreen() {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList, 'Fingerprint'>>();
  const setFingerprintEnabled = useAuthStore((s) => s.setFingerprintEnabled);
  const [scanning, setScanning] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    setAvailable(hasHardware && isEnrolled);
  };

  const handleEnableFingerprint = async () => {
    setScanning(true);

    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Confirm your fingerprint',
        fallbackLabel: 'Use PIN',
      });

      if (result.success) {
        setFingerprintEnabled(true);
        setTimeout(() => {
          navigation.navigate('Success');
        }, 1800);
      }
    } catch (error) {
      // Authentication failed or cancelled
    } finally {
      setScanning(false);
    }
  };

  const handleSkip = () => {
    setFingerprintEnabled(false);
    navigation.navigate('Success');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <FingerprintIcon size={120} scanning={scanning} />

        <Text style={styles.title}>Enable Fingerprint Login</Text>
        <Text style={styles.subtitle}>
          Biometric data never leaves your device. Your PIN always works as backup.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Enable Fingerprint"
          onPress={handleEnableFingerprint}
          fullWidth
          disabled={!available}
        />
        <Button
          title="Skip for now"
          onPress={handleSkip}
          variant="tertiary"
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
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.foreground,
    marginTop: 32,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: colors.mutedForeground,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
    gap: 12,
  },
});
```

- [ ] **Step 5: Create Success screen with animated checkmark (src/app/auth/success.tsx)**

Create `C:\Users\jicoo\FloweApp\src\app\auth\success.tsx`:
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
  Fingerprint: undefined;
  Success: undefined;
};

export default function SuccessScreen() {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList, 'Success'>>();
  const login = useAuthStore((s) => s.login);
  const fingerprintEnabled = useAuthStore((s) => s.fingerprintEnabled);
  const pin = useAuthStore((s) => s.pin);

  const checkScale = useSharedValue(0);
  const ring1Scale = useSharedValue(0);
  const ring2Scale = useSharedValue(0);
  const ring1Opacity = useSharedValue(0);
  const ring2Opacity = useSharedValue(0);

  useEffect(() => {
    // Animate checkmark
    checkScale.value = withSpring(1, {
      damping: 10,
      stiffness: 100,
    });

    // Animate glow rings
    ring1Scale.value = withDelay(200, withSpring(1, { damping: 15, stiffness: 80 }));
    ring1Opacity.value = withDelay(200, withSequence(
      withTiming(1, { duration: 300 }),
      withDelay(500, withTiming(0, { duration: 300 }))
    ));

    ring2Scale.value = withDelay(500, withSpring(1, { damping: 15, stiffness: 80 }));
    ring2Opacity.value = withDelay(500, withSequence(
      withTiming(1, { duration: 300 }),
      withDelay(500, withTiming(0, { duration: 300 }))
    ));

    // Auto advance after showing success
    setTimeout(() => {
      login();
    }, 2500);
  }, []);

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const ring1Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring1Scale.value }],
    opacity: ring1Opacity.value,
  }));

  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring2Scale.value }],
    opacity: ring2Opacity.value,
  }));

  const handleContinue = () => {
    login();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Animated.View style={[styles.ring, styles.ring1, ring1Style]} />
          <Animated.View style={[styles.ring, styles.ring2, ring2Style]} />
          <Animated.View style={[styles.checkContainer, checkStyle]}>
            <Text style={styles.check}>✓</Text>
          </Animated.View>
        </View>

        <Text style={styles.title}>Your wallet is secured!</Text>

        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>PIN</Text>
            <Text style={styles.summaryValue}>Configured</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Fingerprint</Text>
            <Text style={styles.summaryValue}>
              {fingerprintEnabled ? 'Enabled' : 'Disabled'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue to App"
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
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  ring: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  ring1: {
    width: 100,
    height: 100,
  },
  ring2: {
    width: 120,
    height: 120,
  },
  checkContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    fontSize: 40,
    color: colors.primaryForeground,
    fontWeight: '700',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 32,
  },
  summary: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    width: '100%',
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: colors.mutedForeground,
    fontSize: 14,
  },
  summaryValue: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
});
```

---

## Task 5: Create Auth Stack Navigator

**Files:** `src/app/auth/_layout.tsx` (create)

- [ ] **Step 1: Create auth stack navigator**

Create `C:\Users\jicoo\FloweApp\src\app\auth\_layout.tsx`:
```typescript
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../../theme';

import WelcomeScreen from './index';
import CreatePINScreen from './create-pin';
import ConfirmPINScreen from './confirm-pin';
import FingerprintScreen from './fingerprint';
import SuccessScreen from './success';

export type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
  Fingerprint: undefined;
  Success: undefined;
};

const Stack = createStackNavigator<AuthStackParamList>();

export default function AuthLayout() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="CreatePIN" component={CreatePINScreen} />
      <Stack.Screen name="ConfirmPIN" component={ConfirmPINScreen} />
      <Stack.Screen name="Fingerprint" component={FingerprintScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
    </Stack.Navigator>
  );
}
```

---

## Task 6: Update Main Layout to Use Auth Screen

**Files:** `src/app/_layout.tsx` (modify)

- [ ] **Step 1: Update main layout to import AuthLayout**

Modify the import and replace the placeholder:
```typescript
// Add this import
import AuthLayout from './auth/_layout';

// Replace AuthPlaceholder in AuthStack with AuthLayout
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AuthSetup" component={AuthLayout} />
    </Stack.Navigator>
  );
}
```

---

## Task 7: Verify Auth Flow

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

Expected: Metro bundler starts, auth flow screens are navigable

---

## Commit

- [ ] **Step: Commit Phase 2 work**

Run:
```bash
cd C:\Users\jicoo\FloweApp && git add -A && git commit -m "feat: Phase 2 - Auth flow

- Install expo-local-authentication, expo-secure-store, expo-crypto
- Build PIN components: PINDots, PINPad, FingerprintIcon
- Build auth screens: Welcome, CreatePIN, ConfirmPIN, Fingerprint, Success
- Create auth stack navigator
- Add shake animation on PIN mismatch
- Add success animation with checkmark and glow rings
- Integrate fingerprint enrollment with expo-local-authentication

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Summary

After Phase 2:
- Complete auth flow working
- PIN creation with 6-digit numpad
- PIN confirmation with shake on mismatch
- Fingerprint enrollment
- Success animation with checkmark

**Next phase:** Phase 3 - Onboarding Flow (Name + Accounts)