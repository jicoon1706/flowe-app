import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sparkles } from 'lucide-react-native';
import { colors } from '../../theme';
import { useTransactionStore } from '../../stores';

export default function AnalysisScreen() {
  const transactions = useTransactionStore((s) => s.transactions);
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthlyTransactions = transactions.filter((t) => t.date.startsWith(currentMonth));
  const income = monthlyTransactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = monthlyTransactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netSavings = income - expenses;
  const savingsRate = income > 0 ? (netSavings / income) * 100 : 0;
  const categoryBreakdown = monthlyTransactions.reduce((acc, t) => {
    if (t.type !== 'expense') return acc;
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);
  const topCategories = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Analysis</Text>
        <Sparkles size={24} color={colors.primary} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.heroCard, { backgroundColor: savingsRate > 20 ? '#6bcf7f20' : savingsRate > 0 ? colors.primary + '20' : colors.destructive + '20' }]}>
          <Text style={styles.heroLabel}>Net Savings</Text>
          <Text style={[styles.heroAmount, { color: savingsRate > 20 ? '#6bcf7f' : savingsRate > 0 ? colors.primary : colors.destructive }]}>
            RM {netSavings.toFixed(2)}
          </Text>
          <Text style={styles.heroSubtext}>{savingsRate.toFixed(0)}% savings rate this month</Text>
        </View>
        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryAmount, { color: '#6bcf7f' }]}>+ RM {income.toFixed(2)}</Text>
            <Text style={styles.summaryLabel}>Income</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryAmount, { color: colors.destructive }]}>- RM {expenses.toFixed(2)}</Text>
            <Text style={styles.summaryLabel}>Expenses</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Spending by Category</Text>
        {topCategories.length === 0 ? (
          <Text style={styles.emptyText}>No expense data yet</Text>
        ) : (
          <View style={styles.categoryList}>
            {topCategories.map(([category, amount]) => {
              const percentage = expenses > 0 ? (amount / expenses) * 100 : 0;
              return (
                <View key={category} style={styles.categoryItem}>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{category}</Text>
                    <Text style={styles.categoryAmount}>RM {amount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.categoryBar}>
                    <View style={[styles.categoryFill, { width: `${percentage}%` }]} />
                  </View>
                  <Text style={styles.categoryPercent}>{percentage.toFixed(0)}%</Text>
                </View>
              );
            })}
          </View>
        )}
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>Rich Dad Insight</Text>
          <Text style={styles.insightText}>
            {savingsRate > 50 ? "Exceptional savings rate! You're building wealth fast." :
             savingsRate > 20 ? "Good savings rate. Keep pushing to increase your assets." :
             "Focus on reducing expenses to increase your savings rate."}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  content: { padding: 16, paddingBottom: 100 },
  heroCard: { borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16 },
  heroLabel: { fontSize: 14, color: colors.mutedForeground, marginBottom: 8 },
  heroAmount: { fontSize: 36, fontWeight: '700', marginBottom: 4 },
  heroSubtext: { fontSize: 12, color: colors.mutedForeground },
  summary: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  summaryItem: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center' },
  summaryAmount: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  summaryLabel: { fontSize: 12, color: colors.mutedForeground },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 12 },
  categoryList: { backgroundColor: colors.card, borderRadius: 12, padding: 16, gap: 16 },
  categoryItem: { gap: 8 },
  categoryInfo: { flexDirection: 'row', justifyContent: 'space-between' },
  categoryName: { fontSize: 14, color: colors.foreground },
  categoryAmount: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  categoryBar: { height: 6, backgroundColor: colors.muted, borderRadius: 3 },
  categoryFill: { height: 6, backgroundColor: colors.primary, borderRadius: 3 },
  categoryPercent: { fontSize: 12, color: colors.mutedForeground, textAlign: 'right' },
  insightCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginTop: 24 },
  insightTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 8 },
  insightText: { fontSize: 14, color: colors.mutedForeground, lineHeight: 20 },
  emptyText: { color: colors.mutedForeground, textAlign: 'center', marginTop: 20 },
});