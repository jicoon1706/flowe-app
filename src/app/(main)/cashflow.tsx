import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Info } from 'lucide-react-native';
import { colors } from '../../theme';

export default function CashFlowScreen() {
  const totalAssets = 12500;
  const totalLiabilities = 3500;
  const passiveIncome = 800;
  const netWorth = totalAssets - totalLiabilities;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>Cash Flow</Text>
          <Info size={24} color={colors.foreground} />
        </View>

        <View style={[styles.classCard, { backgroundColor: colors.primary + '20' }]}>
          <Text style={styles.classEmoji}>💎</Text>
          <View style={styles.classInfo}>
            <Text style={[styles.classLabel, { color: colors.primary }]}>Diamond</Text>
            <Text style={styles.classPattern}>Rich Pattern</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>RM {totalAssets.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Assets</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.destructive }]}>RM {totalLiabilities.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Liabilities</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#6bcf7f' }]}>RM {passiveIncome.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Passive Income</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: netWorth >= 0 ? '#6bcf7f' : colors.destructive }]}>RM {netWorth.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Net Worth</Text>
          </View>
        </View>

        <View style={styles.diagramCard}>
          <Text style={styles.diagramTitle}>Your Cash Flow Pattern</Text>
          <View style={styles.diagram}>
            <Text style={styles.diagramEmoji}>🏆 → 💰 → 📈 → 🔄 Reinvest</Text>
            <Text style={styles.diagramDesc}>Assets generate income that reinvests</Text>
          </View>
          <Text style={styles.patternHint}>Rich Pattern: Passive income exceeds expenses</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Assets</Text>
            <Text style={[styles.sectionAdd, { color: colors.primary }]}>+ Add</Text>
          </View>
          <View style={styles.sectionList}>
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listItemName}>ASB</Text>
                <Text style={styles.listItemDetail}>RM 10,000 • RM 50/mo</Text>
              </View>
              <Text style={[styles.listItemValue, { color: '#6bcf7f' }]}>RM 10,000</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Liabilities</Text>
            <Text style={[styles.sectionAdd, { color: colors.primary }]}>+ Add</Text>
          </View>
          <View style={styles.sectionList}>
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listItemName}>Car Loan</Text>
                <Text style={styles.listItemDetail}>RM 700/mo • 5.5% interest</Text>
              </View>
              <Text style={[styles.listItemValue, { color: colors.destructive }]}>RM 35,000</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 16, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  classCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 16, marginBottom: 16, gap: 16 },
  classEmoji: { fontSize: 40 },
  classInfo: { flex: 1 },
  classLabel: { fontSize: 18, fontWeight: '700' },
  classPattern: { fontSize: 14, color: colors.mutedForeground },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  statCard: { width: '48%', backgroundColor: colors.card, borderRadius: 12, padding: 16 },
  statValue: { fontSize: 16, fontWeight: '700', color: colors.foreground, marginBottom: 4 },
  statLabel: { fontSize: 12, color: colors.mutedForeground },
  diagramCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 16 },
  diagramTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 12 },
  diagram: { alignItems: 'center', paddingVertical: 16 },
  diagramEmoji: { fontSize: 24, marginBottom: 8 },
  diagramDesc: { fontSize: 12, color: colors.mutedForeground, textAlign: 'center' },
  patternHint: { fontSize: 12, color: colors.mutedForeground, textAlign: 'center', fontStyle: 'italic' },
  section: { marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground },
  sectionAdd: { fontSize: 14, fontWeight: '500' },
  sectionList: { backgroundColor: colors.card, borderRadius: 12, overflow: 'hidden' },
  listItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  listItemName: { fontSize: 14, fontWeight: '500', color: colors.foreground, marginBottom: 2 },
  listItemDetail: { fontSize: 12, color: colors.mutedForeground },
  listItemValue: { fontSize: 14, fontWeight: '600' },
});