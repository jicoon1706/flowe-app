import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useState } from 'react';
import { colors } from '../../theme';

const AFFIRMATIONS = [
  { text: "The rich don't work for money, money works for them.", category: 'Investing' },
  { text: "Financial freedom is available to those who learn the difference.", category: 'Mindset' },
  { text: "Savings is the gap between your income and your expenses.", category: 'Saving' },
  { text: "Awareness of your spending is the first step to wealth.", category: 'Awareness' },
  { text: "Invest in your knowledge before you invest in assets.", category: 'Investing' },
];

interface AffirmationCardProps {
  onShare?: () => void;
}

export function AffirmationCard({ onShare }: AffirmationCardProps) {
  const [favorited, setFavorited] = useState(false);
  const heartScale = useSharedValue(1);

  const randomAffirmation = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];

  const handleFavorite = () => {
    heartScale.value = withSpring(1.3, { damping: 10 }, () => {
      heartScale.value = withSpring(1);
    });
    setFavorited(!favorited);
  };

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: colors.primary + '30' }]}>
          <Text style={[styles.badgeText, { color: colors.primary }]}>
            {randomAffirmation.category}
          </Text>
        </View>
        <Animated.View style={heartStyle}>
          <Pressable onPress={handleFavorite}>
            <Text style={styles.heart}>{favorited ? '❤️' : '🤍'}</Text>
          </Pressable>
        </Animated.View>
      </View>
      <Text style={styles.quote}>"{randomAffirmation.text}"</Text>
      <Text style={styles.attribution}>— Robert Kiyosaki</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  heart: {
    fontSize: 20,
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    color: colors.primaryForeground,
    lineHeight: 24,
    marginBottom: 8,
  },
  attribution: {
    fontSize: 12,
    color: colors.primaryForeground,
    opacity: 0.8,
  },
});