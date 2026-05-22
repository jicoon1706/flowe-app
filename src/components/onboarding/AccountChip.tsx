import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../theme';
import type { Account } from '../../types';

interface AccountChipProps {
  account: Account;
  onRemove: () => void;
}

export function AccountChip({ account, onRemove }: AccountChipProps) {
  const iconMap: Record<string, string> = {
    piggy: '🐷',
    coin: '🪙',
    home: '🏠',
    gift: '🎁',
    car: '🚗',
    rocket: '🚀',
    palm: '🌴',
    building: '🏢',
    train: '🚂',
    target: '🎯',
  };

  const getBalanceText = () => {
    if (account.type === 'tabung') {
      return `RM ${account.balance.toFixed(0)} / ${account.target.toFixed(0)}`;
    }
    return `RM ${account.balance.toFixed(2)}`;
  };

  const getTypeLabel = () => {
    switch (account.type) {
      case 'bank':
        return 'Bank';
      case 'tabung':
        return 'Tabung';
      case 'wallet':
        return 'Wallet';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {account.type === 'tabung' ? (
          <Text style={styles.icon}>{iconMap[account.icon] || '🐷'}</Text>
        ) : account.type === 'bank' ? (
          <Text style={styles.icon}>🏦</Text>
        ) : (
          <Text style={styles.icon}>👛</Text>
        )}
        <View>
          <Text style={styles.name}>{account.name}</Text>
          <Text style={styles.balance}>{getBalanceText()}</Text>
        </View>
      </View>
      <View style={[styles.badge, { backgroundColor: account.color + '30' }]}>
        <Text style={[styles.badgeText, { color: account.color }]}>{getTypeLabel()}</Text>
      </View>
      <Pressable onPress={onRemove} style={styles.removeButton}>
        <Text style={styles.removeText}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 28,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
  },
  balance: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  removeButton: {
    padding: 4,
  },
  removeText: {
    fontSize: 16,
    color: colors.mutedForeground,
  },
});