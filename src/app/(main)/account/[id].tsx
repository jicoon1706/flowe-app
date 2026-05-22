import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../../theme';
import { useAccountStore, useTransactionStore } from '../../../stores';
import type { BankAccount, WalletAccount } from '../../../types';

type RoutePropType = RouteProp<{ AccountDetail: { accountId: string } }, 'AccountDetail'>;

export default function AccountDetailScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation();
  const { accountId } = route.params;
  const accounts = useAccountStore((s) => s.accounts);
  const account = accounts.find((a) => a.id === accountId) as BankAccount | WalletAccount | undefined;
  const transactions = useTransactionStore((s) => s.transactions);
  const accountTransactions = transactions.filter((t) => t.accountId === accountId);
  const [balanceVisible, setBalanceVisible] = useState(true);

  if (!account) return (
    <SafeAreaView style={styles.container}><Text style={styles.error}>Account not found</Text></SafeAreaView>
  );

  const monthlyIncome = accountTransactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpenses = accountTransactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}><ChevronLeft size={24} color={colors.foreground} /></Pressable>
        <Text style={styles.title}>{account.name}</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceAmount}>{balanceVisible ? `RM ${account.balance.toFixed(2)}` : 'RM -----'}</Text>
            <Pressable onPress={() => setBalanceVisible(!balanceVisible)}>
              {balanceVisible ? <EyeOff size={20} color={colors.mutedForeground} /> : <Eye size={20} color={colors.mutedForeground} />}
            </Pressable>
          </View>
          {account.type === 'bank' && <Text style={styles.accountNumber}>****{account.last4Digits}</Text>}
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={[styles.statAmount, { color: '#6bcf7f' }]}>+ RM {monthlyIncome.toFixed(2)}</Text><Text style={styles.statLabel}>Income</Text></View>
          <View style={styles.stat}><Text style={[styles.statAmount, { color: colors.destructive }]}>- RM {monthlyExpenses.toFixed(2)}</Text><Text style={styles.statLabel}>Expenses</Text></View>
        </View>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {accountTransactions.length === 0 ? (
          <Text style={styles.emptyText}>No transactions yet</Text>
        ) : (
          <View style={styles.transactionList}>
            {accountTransactions.slice(0, 10).map((t) => (
              <View key={t.id} style={styles.transactionItem}>
                <View>
                  <Text style={styles.transactionName}>{t.name}</Text>
                  <Text style={styles.transactionDate}>{t.date}</Text>
                </View>
                <Text style={[styles.transactionAmount, { color: t.type === 'income' ? '#6bcf7f' : colors.destructive }]}>
                  {t.type === 'income' ? '+' : '-'} RM {t.amount.toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  balanceCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, marginBottom: 16 },
  balanceLabel: { fontSize: 14, color: colors.mutedForeground, marginBottom: 8 },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  balanceAmount: { fontSize: 28, fontWeight: '700', color: colors.foreground },
  accountNumber: { fontSize: 14, color: colors.mutedForeground, marginTop: 8 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  stat: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center' },
  statAmount: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  statLabel: { fontSize: 12, color: colors.mutedForeground },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 12 },
  transactionList: { gap: 8 },
  transactionItem: { backgroundColor: colors.card, borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  transactionName: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  transactionDate: { fontSize: 12, color: colors.mutedForeground },
  transactionAmount: { fontSize: 14, fontWeight: '600' },
  error: { color: colors.destructive, textAlign: 'center', marginTop: 40 },
  emptyText: { color: colors.mutedForeground, textAlign: 'center', marginTop: 20 },
});