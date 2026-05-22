import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Download, Trash2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../theme';
import { useAccountStore, useTransactionStore } from '../../../stores';

export default function DataSettingsScreen() {
  const navigation = useNavigation();
  const clearAccounts = useAccountStore((s) => s.clearAccounts);
  const clearTransactions = useTransactionStore((s) => s.clearTransactions);

  const handleExport = () => {
    Alert.alert('Export Data', 'Your data will be exported as JSON.');
  };

  const handleReset = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete all your accounts, transactions, and settings. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            clearAccounts();
            clearTransactions();
            (navigation as any).navigate('Settings');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Data</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>EXPORT</Text>
        <Pressable style={styles.card} onPress={handleExport}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Download size={20} color={colors.foreground} />
              <Text style={styles.label}>Export Data</Text>
            </View>
            <Text style={styles.description}>Download as JSON</Text>
          </View>
        </Pressable>

        <Text style={styles.sectionTitle}>DANGER ZONE</Text>
        <Pressable style={[styles.card, styles.dangerCard]} onPress={handleReset}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Trash2 size={20} color={colors.destructive} />
              <Text style={[styles.label, { color: colors.destructive }]}>Reset All Data</Text>
            </View>
          </View>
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
  dangerCard: { borderWidth: 1, borderColor: colors.destructive + '40' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  description: { fontSize: 12, color: colors.mutedForeground },
});