import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';

export function BalanceBanner() {
  const [visible, setVisible] = useState(true);
  const accounts = useAccountStore((s) => s.accounts);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Total Balance</Text>
        <Pressable onPress={() => setVisible(!visible)} style={styles.eyeButton}>
          {visible ? (
            <Eye size={20} color={colors.foreground} />
          ) : (
            <EyeOff size={20} color={colors.foreground} />
          )}
        </Pressable>
      </View>
      <Text style={styles.amount}>
        {visible ? `RM ${totalBalance.toFixed(2)}` : 'RM -----'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  eyeButton: {
    padding: 4,
  },
  amount: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.foreground,
  },
});