import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { colors } from '../../../theme';

export default function NotificationsSettingsScreen() {
  const navigation = useNavigation();
  const [settings, setSettings] = useState({
    cashflow: true,
    expense: true,
    income: true,
    tabung: true,
    weekly: true,
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>ALERTS</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Cash Flow</Text>
              <Text style={styles.description}>Rich/Poor pattern alerts</Text>
            </View>
            <Switch
              value={settings.cashflow}
              onValueChange={(v) => setSettings((s) => ({ ...s, cashflow: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.cashflow ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Expenses</Text>
              <Text style={styles.description}>When transactions are recorded</Text>
            </View>
            <Switch
              value={settings.expense}
              onValueChange={(v) => setSettings((s) => ({ ...s, expense: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.expense ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Income</Text>
              <Text style={styles.description}>When money comes in</Text>
            </View>
            <Switch
              value={settings.income}
              onValueChange={(v) => setSettings((s) => ({ ...s, income: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.income ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Tabung Reminders</Text>
              <Text style={styles.description}>Weekly savings reminders</Text>
            </View>
            <Switch
              value={settings.tabung}
              onValueChange={(v) => setSettings((s) => ({ ...s, tabung: v }))}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={settings.tabung ? colors.primary : colors.mutedForeground}
            />
          </View>
        </View>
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
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  rowLeft: { flex: 1 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  description: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
});