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