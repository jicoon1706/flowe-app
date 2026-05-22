import { View, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface PINPadProps {
  onDigit: (digit: string) => void;
  onDelete: () => void;
  disabled?: boolean;
}

export function PINPad({ onDigit, onDelete, disabled }: PINPadProps) {
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete'],
  ];

  return (
    <View style={styles.container}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key, keyIndex) => {
            if (key === '') {
              return <View key={keyIndex} style={styles.emptyKey} />;
            }

            if (key === 'delete') {
              return (
                <Pressable
                  key={keyIndex}
                  onPress={onDelete}
                  disabled={disabled}
                  style={({ pressed }) => [
                    styles.key,
                    pressed && styles.keyPressed,
                    disabled && styles.keyDisabled,
                  ]}
                >
                  <Text style={styles.deleteText}>⌫</Text>
                </Pressable>
              );
            }

            return (
              <Pressable
                key={keyIndex}
                onPress={() => onDigit(key)}
                disabled={disabled}
                style={({ pressed }) => [
                  styles.key,
                  pressed && styles.keyPressed,
                  disabled && styles.keyDisabled,
                ]}
              >
                <Text style={styles.keyText}>{key}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  key: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyPressed: {
    backgroundColor: colors.muted,
  },
  keyDisabled: {
    opacity: 0.5,
  },
  emptyKey: {
    width: 72,
    height: 72,
  },
  keyText: {
    fontSize: 28,
    fontWeight: '500',
    color: colors.foreground,
  },
  deleteText: {
    fontSize: 24,
    color: colors.foreground,
  },
});