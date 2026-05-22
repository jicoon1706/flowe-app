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