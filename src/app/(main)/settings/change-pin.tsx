import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../../theme';

export default function ChangePINScreen() {
  const navigation = useNavigation();
  const [step, setStep] = useState<'current' | 'new' | 'confirm'>('current');
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');

  const getCurrentPin = () => {
    if (step === 'current') return currentPin;
    if (step === 'new') return newPin;
    return confirmPin;
  };

  const setCurrentPinValue = (pin: string) => {
    if (step === 'current') setCurrentPin(pin);
    else if (step === 'new') setNewPin(pin);
    else setConfirmPin(pin);
  };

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
        navigation.goBack();
      } else {
        setError('PINs do not match');
        setConfirmPin('');
      }
    }
  };

  const handleKeyPress = (key: string) => {
    const current = getCurrentPin();
    if (key === 'del') {
      setCurrentPinValue(current.slice(0, -1));
    } else if (current.length < 6) {
      const newValue = current + key;
      setCurrentPinValue(newValue);
      if (newValue.length === 6) {
        setTimeout(handleComplete, 100);
      }
    }
  };

  const renderDots = () => {
    const pin = getCurrentPin();
    return (
      <View style={styles.dots}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={[styles.dot, pin.length > i && styles.dotFilled]} />
        ))}
      </View>
    );
  };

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
        {renderDots()}
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.numpad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((key, i) => (
            <Pressable
              key={i}
              style={[styles.key, key === '' && styles.keyEmpty]}
              onPress={() => key !== '' && handleKeyPress(key === 'del' ? 'del' : String(key))}
            >
              {key === 'del' ? (
                <Text style={styles.keyText}>⌫</Text>
              ) : key !== '' ? (
                <Text style={styles.keyText}>{key}</Text>
              ) : null}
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