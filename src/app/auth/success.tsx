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