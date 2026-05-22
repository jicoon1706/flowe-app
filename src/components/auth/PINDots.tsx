import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface PINDotsProps {
  length: number;
  filled: number;
  error?: boolean;
}

export function PINDots({ length, filled, error }: PINDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i < filled && styles.dotFilled,
            error && styles.dotError,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 16,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.mutedForeground,
    backgroundColor: 'transparent',
  },
  dotFilled: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dotError: {
    borderColor: colors.destructive,
    backgroundColor: colors.destructive,
  },
});