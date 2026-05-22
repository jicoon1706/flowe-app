import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../theme';
import { useTransactionStore } from '../../stores';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, getDay } from 'date-fns';

export default function CalendarScreen() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const transactions = useTransactionStore((s) => s.transactions);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const monthLabel = format(currentMonth, 'MMMM yyyy');

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getTransactionsForDay = (date: Date) => {
    return transactions.filter((t) => t.date.startsWith(format(date, 'yyyy-MM-dd')));
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income' && t.date.startsWith(format(currentMonth, 'yyyy-MM')))
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(format(currentMonth, 'yyyy-MM')))
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Calendar</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryAmount, { color: '#6bcf7f' }]}>+ RM {totalIncome.toFixed(2)}</Text>
          <Text style={styles.summaryLabel}>Income</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryAmount, { color: colors.destructive }]}>- RM {totalExpense.toFixed(2)}</Text>
          <Text style={styles.summaryLabel}>Expense</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryAmount}>RM {(totalIncome - totalExpense).toFixed(2)}</Text>
          <Text style={styles.summaryLabel}>Net</Text>
        </View>
      </View>

      <View style={styles.monthNav}>
        <Pressable onPress={prevMonth} style={styles.navButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.monthLabel}>{monthLabel}</Text>
        <Pressable onPress={nextMonth} style={styles.navButton}>
          <ChevronRight size={24} color={colors.foreground} />
        </Pressable>
      </View>

      <View style={styles.calendar}>
        <View style={styles.dayHeaders}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <Text key={day} style={styles.dayHeader}>{day}</Text>
          ))}
        </View>
        <View style={styles.daysGrid}>
          {Array.from({ length: getDay(startOfMonth(currentMonth)) }).map((_, i) => (
            <View key={`empty-${i}`} style={styles.dayCell} />
          ))}
          {days.map((day) => {
            const dayTransactions = getTransactionsForDay(day);
            const hasIncome = dayTransactions.some((t) => t.type === 'income');
            const hasExpense = dayTransactions.some((t) => t.type === 'expense');
            const today = isToday(day);
            return (
              <View key={day.toISOString()} style={styles.dayCell}>
                <View style={[styles.dayCircle, today && styles.dayCircleToday]}>
                  <Text style={[styles.dayText, today && styles.dayTextToday]}>{format(day, 'd')}</Text>
                </View>
                <View style={styles.dots}>
                  {hasIncome && <View style={[styles.dot, { backgroundColor: '#6bcf7f' }]} />}
                  {hasExpense && <View style={[styles.dot, { backgroundColor: colors.destructive }]} />}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 16, paddingVertical: 16 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  summary: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 16, gap: 12 },
  summaryItem: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 12, alignItems: 'center' },
  summaryAmount: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 4 },
  summaryLabel: { fontSize: 12, color: colors.mutedForeground },
  monthNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16 },
  navButton: { padding: 8 },
  monthLabel: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  calendar: { paddingHorizontal: 16 },
  dayHeaders: { flexDirection: 'row', marginBottom: 8 },
  dayHeader: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '500', color: colors.mutedForeground },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', paddingVertical: 4 },
  dayCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  dayCircleToday: { backgroundColor: colors.primary },
  dayText: { fontSize: 14, color: colors.foreground },
  dayTextToday: { color: colors.primaryForeground, fontWeight: '600' },
  dots: { flexDirection: 'row', gap: 2, marginTop: 2 },
  dot: { width: 4, height: 4, borderRadius: 2 },
});