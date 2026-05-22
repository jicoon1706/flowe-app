import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';
import type { Account, BankAccount, TabungAccount, WalletAccount } from '../../types';

interface AccountCardsProps {
  onSelectAccount: (account: Account) => void;
  onSelectTabung: (tabung: TabungAccount) => void;
}

export function AccountCards({ onSelectAccount, onSelectTabung }: AccountCardsProps) {
  const accounts = useAccountStore((s) => s.accounts);

  if (accounts.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No accounts yet</Text>
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {accounts.map((account) => (
        <Pressable
          key={account.id}
          onPress={() => {
            if (account.type === 'tabung') {
              onSelectTabung(account as TabungAccount);
            } else {
              onSelectAccount(account);
            }
          }}
          style={[styles.card, { backgroundColor: account.color + '20' }]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.icon}>
              {account.type === 'bank' ? '🏦' : account.type === 'tabung' ? '🐷' : '👛'}
            </Text>
            <Text style={[styles.balance, { color: account.color }]}>
              RM {account.balance.toFixed(2)}
            </Text>
          </View>
          <Text style={styles.name}>{account.name}</Text>
          {account.type === 'bank' && (
            <Text style={styles.detail}>
              ****{(account as BankAccount).last4Digits}
            </Text>
          )}
          {account.type === 'tabung' && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.min((account.balance / account.target) * 100, 100)}%`,
                      backgroundColor: account.color,
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                {((account.balance / account.target) * 100).toFixed(0)}%
              </Text>
            </View>
          )}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 4,
    gap: 12,
  },
  card: {
    width: 140,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  icon: {
    fontSize: 24,
  },
  balance: {
    fontSize: 14,
    fontWeight: '700',
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: 4,
  },
  detail: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: colors.muted,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    color: colors.mutedForeground,
  },
  empty: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.mutedForeground,
    fontSize: 14,
  },
});