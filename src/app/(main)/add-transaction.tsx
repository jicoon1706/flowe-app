import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { Input, Button } from '../../components/common';
import { useAccountStore, useTransactionStore } from '../../stores';
import type { TransactionType } from '../../types';

const CATEGORIES = [
  { id: 'food', label: 'Food', icon: '🍔' },
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'bills', label: 'Bills', icon: '📄' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'income', label: 'Income', icon: '💰' },
  { id: 'others', label: 'Others', icon: '📦' },
];

export default function AddTransactionScreen() {
  const accounts = useAccountStore((s) => s.accounts);
  const addTransaction = useTransactionStore((s) => s.addTransaction);

  const [type, setType] = useState<TransactionType>('expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('others');
  const [accountId, setAccountId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = () => {
    if (!name || !amount || !accountId) return;
    const transaction = {
      id: `txn_${Date.now()}`,
      type,
      name,
      amount: parseFloat(amount),
      category,
      accountId,
      date,
    };
    addTransaction(transaction);
    setName('');
    setAmount('');
    setCategory('others');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Add Transaction</Text>
      </View>

      <View style={styles.tabs}>
        {(['expense', 'income', 'transfer'] as TransactionType[]).map((t) => (
          <Pressable key={t} onPress={() => setType(t)} style={[styles.tab, type === t && styles.tabActive]}>
            <Text style={[styles.tabText, type === t && styles.tabTextActive]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView style={styles.form} contentContainerStyle={styles.formContent}>
        <Input label="Name" value={name} onChangeText={setName} placeholder="e.g., Lunch at Mamak" />
        <Input label="Amount (RM)" value={amount} onChangeText={setAmount} placeholder="0.00" keyboardType="numeric" />

        <View style={styles.field}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.chips}>
            {CATEGORIES.filter((c) => type !== 'income' || c.id === 'income').map((cat) => (
              <Pressable key={cat.id} onPress={() => setCategory(cat.id)} style={[styles.chip, category === cat.id && styles.chipActive]}>
                <Text style={styles.chipIcon}>{cat.icon}</Text>
                <Text style={[styles.chipLabel, category === cat.id && styles.chipLabelActive]}>{cat.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Account</Text>
          <View style={styles.accountList}>
            {accounts.map((account) => (
              <Pressable key={account.id} onPress={() => setAccountId(account.id)} style={[styles.accountItem, accountId === account.id && styles.accountItemActive]}>
                <Text style={styles.accountName}>{account.name}</Text>
                <Text style={styles.accountBalance}>RM {account.balance.toFixed(2)}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Input label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />

        <Pressable style={styles.scanButton}>
          <Camera size={20} color={colors.primary} />
          <Text style={styles.scanButtonText}>Scan Receipt</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.footer}>
        <Button title={type === 'transfer' ? 'Transfer' : 'Submit'} onPress={handleSubmit} disabled={!name || !amount || !accountId} fullWidth />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 16, paddingVertical: 16, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 8, backgroundColor: colors.card, alignItems: 'center' },
  tabActive: { backgroundColor: colors.primary },
  tabText: { fontSize: 14, fontWeight: '500', color: colors.mutedForeground },
  tabTextActive: { color: colors.primaryForeground },
  form: { flex: 1 },
  formContent: { padding: 16, gap: 16 },
  field: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: colors.card, borderRadius: 20, borderWidth: 2, borderColor: 'transparent' },
  chipActive: { borderColor: colors.primary, backgroundColor: colors.primary + '20' },
  chipIcon: { fontSize: 16 },
  chipLabel: { fontSize: 12, color: colors.mutedForeground },
  chipLabelActive: { color: colors.primary },
  accountList: { gap: 8 },
  accountItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: colors.card, borderRadius: 12, borderWidth: 2, borderColor: 'transparent' },
  accountItemActive: { borderColor: colors.primary },
  accountName: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  accountBalance: { fontSize: 14, color: colors.mutedForeground },
  scanButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 14 },
  scanButtonText: { fontSize: 14, fontWeight: '600', color: colors.primaryForeground },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: colors.border },
});