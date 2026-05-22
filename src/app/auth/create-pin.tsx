import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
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

  const handleDigit = (digit: string) => {
    if (pin.length < PIN_LENGTH) {
      const newPin = pin + digit;
      setPinValue(newPin);

      if (newPin.length === PIN_LENGTH) {
        setPin(newPin);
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
  footer: {
    paddingHorizontal: 48,
    paddingBottom: 40,
  },
});