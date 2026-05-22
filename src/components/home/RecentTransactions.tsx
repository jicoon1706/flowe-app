import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../theme';
import { useTransactionStore } from '../../stores';
import type { Transaction } from '../../types';

interface RecentTransactionsProps {
  onSeeAll: () => void;
  onSelectTransaction?: (transaction: Transaction) => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Bills: '📄',
  Shopping: '🛍️',
  Income: '💰',
  Others: '📦',
};

export function RecentTransactions({ onSeeAll, onSelectTransaction }: RecentTransactionsProps) {
  const transactions = useTransactionStore((s) => s.transactions);
  const recent = transactions.slice(0, 5);

  const formatAmount = (transaction: Transaction) => {
    const prefix = transaction.type === 'expense' ? '-' : '+';
    return `${prefix} RM ${transaction.amount.toFixed(2)}`;
  };

  const getAmountColor = (transaction: Transaction) => {
    return transaction.type === 'expense' ? colors.destructive : '#6bcf7f';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recent Transactions</Text>
        <Pressable onPress={onSeeAll}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      {recent.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No transactions yet</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {recent.map((transaction) => (
            <Pressable
              key={transaction.id}
              onPress={() => onSelectTransaction?.(transaction)}
              style={styles.row}
            >
              <View style={styles.rowLeft}>
                <Text style={styles.icon}>
                  {CATEGORY_ICONS[transaction.category] || '📦'}
                </Text>
                <View>
                  <Text style={styles.name}>{transaction.name}</Text>
                  <Text style={styles.date}>{transaction.date}</Text>
                </View>
              </View>
              <Text style={[styles.amount, { color: getAmountColor(transaction) }]}>
                {formatAmount(transaction)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.foreground,
  },
  seeAll: {
    fontSize: 14,
    color: colors.primary,
  },
  list: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 24,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
  },
  date: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.mutedForeground,
    fontSize: 14,
  },
});