import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../theme';

const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Entertainment', 'Health', 'Others'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Gift', 'Others'];

export default function CategoriesSettingsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Categories</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>EXPENSES</Text>
        <View style={styles.card}>
          {EXPENSE_CATEGORIES.map((cat, i) => (
            <View key={cat} style={[styles.row, i < EXPENSE_CATEGORIES.length - 1 && styles.rowBorder]}>
              <Text style={styles.label}>{cat}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.addButton}>
          <Plus size={20} color={colors.primary} />
          <Text style={styles.addText}>Add Category</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>INCOME</Text>
        <View style={styles.card}>
          {INCOME_CATEGORIES.map((cat, i) => (
            <View key={cat} style={[styles.row, i < INCOME_CATEGORIES.length - 1 && styles.rowBorder]}>
              <Text style={styles.label}>{cat}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.addButton}>
          <Plus size={20} color={colors.primary} />
          <Text style={styles.addText}>Add Category</Text>
        </Pressable>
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
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 8, marginTop: 16 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { fontSize: 14, color: colors.foreground },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, borderWidth: 1, borderColor: colors.muted, borderRadius: 12, borderStyle: 'dashed', marginBottom: 24 },
  addText: { fontSize: 14, color: colors.primary, fontWeight: '500' },
});