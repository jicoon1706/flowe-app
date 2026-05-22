import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { colors } from '../../../theme';

export default function SecuritySettingsScreen() {
  const navigation = useNavigation();
  const [fingerprintEnabled, setFingerprintEnabled] = useState(false);
  const [autoLock, setAutoLock] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Security</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>AUTHENTICATION</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Fingerprint Unlock</Text>
              <Text style={styles.description}>Use fingerprint instead of PIN</Text>
            </View>
            <Switch
              value={fingerprintEnabled}
              onValueChange={setFingerprintEnabled}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={fingerprintEnabled ? colors.primary : colors.mutedForeground}
            />
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <View style={styles.rowLeft}>
              <Text style={styles.label}>Auto-Lock</Text>
              <Text style={styles.description}>Lock app when backgrounded</Text>
            </View>
            <Switch
              value={autoLock}
              onValueChange={setAutoLock}
              trackColor={{ false: colors.muted, true: colors.primary + '80' }}
              thumbColor={autoLock ? colors.primary : colors.mutedForeground}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>PIN</Text>
        <Pressable style={styles.card} onPress={() => (navigation as any).navigate('ChangePIN')}>
          <View style={styles.row}>
            <Text style={styles.label}>Change PIN</Text>
            <ChevronRight size={20} color={colors.mutedForeground} />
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
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  rowLeft: { flex: 1 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  description: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
});