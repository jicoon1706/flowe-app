import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Input, Button } from '../../components/common';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

type OnboardingStackParamList = {
  Name: undefined;
  Accounts: undefined;
  Done: undefined;
};

export default function NameScreen() {
  const navigation = useNavigation<StackNavigationProp<OnboardingStackParamList, 'Name'>>();
  const setName = useAuthStore((s) => s.setName);
  const [name, setNameValue] = useState('');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    setName(name.trim());
    navigation.navigate('Accounts');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>👋</Text>
        </View>

        <Text style={styles.title}>What should we call you?</Text>

        <View style={styles.inputContainer}>
          <Input
            value={name}
            onChangeText={(text) => {
              setNameValue(text);
              setError('');
            }}
            placeholder="Your name"
            error={error}
            maxLength={30}
          />
        </View>

        <Text style={styles.privacy}>
          This is stored on your device and in Supabase
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Next"
          onPress={handleNext}
          disabled={!name.trim()}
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
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 32,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  privacy: {
    fontSize: 12,
    color: colors.mutedForeground,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
});