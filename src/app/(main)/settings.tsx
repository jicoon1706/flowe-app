import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, User } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const name = useAuthStore((s) => s.name) || 'User';

  const SettingGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.groupContent}>{children}</View>
    </View>
  );

  const SettingItem = ({ label, value, onPress }: { label: string; value?: string; onPress?: () => void }) => (
    <Pressable style={styles.item} onPress={onPress}>
      <Text style={styles.itemLabel}>{label}</Text>
      <View style={styles.itemRight}>
        {value && <Text style={styles.itemValue}>{value}</Text>}
        <ChevronRight size={20} color={colors.mutedForeground} />
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <Pressable style={styles.profileCard} onPress={() => navigation.navigate('AccountSettings')}>
          <View style={styles.avatar}>
            <User size={32} color={colors.primaryForeground} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{name}</Text>
            <Text style={styles.profileHint}>Tap to edit profile</Text>
          </View>
          <ChevronRight size={20} color={colors.primaryForeground} />
        </Pressable>

        <SettingGroup title="Account">
          <SettingItem label="Display Name" value={name} onPress={() => navigation.navigate('AccountSettings')} />
        </SettingGroup>

        <SettingGroup title="Security">
          <SettingItem label="Change PIN" onPress={() => navigation.navigate('ChangePIN')} />
          <SettingItem label="Fingerprint" value="Enabled" onPress={() => navigation.navigate('SecuritySettings')} />
          <SettingItem label="Auto-lock Timer" value="Immediately" onPress={() => navigation.navigate('SecuritySettings')} />
        </SettingGroup>

        <SettingGroup title="App Settings">
          <SettingItem label="Currency" value="RM (MYR)" />
          <SettingItem label="Notifications" value="On" onPress={() => navigation.navigate('NotificationsSettings')} />
          <SettingItem label="Manage Categories" onPress={() => navigation.navigate('CategoriesSettings')} />
          <SettingItem label="Recurring Payments" />
        </SettingGroup>

        <SettingGroup title="Affirmations">
          <SettingItem label="Show on Home" value="Yes" />
          <SettingItem label="Daily Reminder" value="9:00 AM" />
        </SettingGroup>

        <SettingGroup title="Data">
          <SettingItem label="Export Data" onPress={() => navigation.navigate('DataSettings')} />
          <Pressable style={styles.dangerItem} onPress={() => navigation.navigate('DataSettings')}>
            <Text style={styles.dangerText}>Reset App</Text>
          </Pressable>
        </SettingGroup>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Flowe v1.0.0</Text>
          <Text style={styles.footerText}>Personal Finance Tracker</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 16, paddingBottom: 100 },
  header: { paddingVertical: 16 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: 16, padding: 16, marginBottom: 24, gap: 16 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primaryForeground, alignItems: 'center', justifyContent: 'center' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 18, fontWeight: '600', color: colors.primaryForeground, marginBottom: 2 },
  profileHint: { fontSize: 12, color: colors.primaryForeground, opacity: 0.8 },
  group: { marginBottom: 24 },
  groupTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 8, marginLeft: 4, textTransform: 'uppercase' },
  groupContent: { backgroundColor: colors.card, borderRadius: 12, overflow: 'hidden' },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemLabel: { fontSize: 16, color: colors.foreground },
  itemRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  itemValue: { fontSize: 14, color: colors.mutedForeground },
  dangerItem: { padding: 16, alignItems: 'center' },
  dangerText: { fontSize: 16, color: colors.destructive },
  footer: { alignItems: 'center', paddingVertical: 24 },
  footerText: { fontSize: 12, color: colors.mutedForeground },
});