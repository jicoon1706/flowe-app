import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

export default function DoneScreen() {
  const login = useAuthStore((s) => s.login);
  const name = useAuthStore((s) => s.name);

  const scale = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    textOpacity.value = withDelay(300, withSpring(1));
  }, []);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  const handleContinue = () => {
    login();
  };

  // Auto-advance after 1800ms
  useEffect(() => {
    const timer = setTimeout(() => {
      login();
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View style={[styles.iconContainer, iconStyle]}>
          <View style={styles.iconCircle}>
            <Text style={styles.celebrationEmoji}>🎉</Text>
          </View>
        </Animated.View>

        <Animated.View style={textStyle}>
          <Text style={styles.title}>Welcome aboard, {name}!</Text>
        </Animated.View>

        <Animated.View style={[styles.card, textStyle]}>
          <Text style={styles.cardTitle}>What's next?</Text>
          <View style={styles.tips}>
            <View style={styles.tip}>
              <Text style={styles.tipIcon}>💸</Text>
              <Text style={styles.tipText}>Add your first transaction</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipIcon}>📊</Text>
              <Text style={styles.tipText}>Check your Cash Flow</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipIcon}>📚</Text>
              <Text style={styles.tipText}>Learn Rich Dad lessons</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Start Using Flowe"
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
    marginBottom: 32,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 16,
  },
  celebrationEmoji: {
    fontSize: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: 32,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    width: '100%',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 16,
  },
  tips: {
    gap: 12,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tipIcon: {
    fontSize: 20,
  },
  tipText: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
});