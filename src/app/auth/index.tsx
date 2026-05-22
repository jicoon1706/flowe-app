import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/common';
import { colors } from '../../theme';

type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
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