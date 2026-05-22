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
    'worklet';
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