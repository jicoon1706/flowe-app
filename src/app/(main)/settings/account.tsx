import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Camera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../theme';
import { useAuthStore } from '../../../stores';

export default function AccountSettingsScreen() {
  const navigation = useNavigation();
  const name = useAuthStore((s) => s.name);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.foreground} />
        </Pressable>
        <Text style={styles.title}>Account</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name?.charAt(0).toUpperCase() || '?'}</Text>
          </View>
          <Pressable style={styles.cameraButton}>
            <Camera size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{name || 'Not set'}</Text>
          </View>
          <View style={[styles.row, styles.rowBorder]}>
            <Text style={styles.label}>Financial Identity</Text>
            <Text style={styles.value}>Rich Dad</Text>
          </View>
        </View>

        <Pressable style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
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
  avatarSection: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 32, fontWeight: '700', color: colors.primaryForeground },
  cameraButton: { position: 'absolute', bottom: 0, right: '50%', transform: [{ translateX: 40 }], backgroundColor: colors.card, padding: 8, borderRadius: 20 },
  card: { backgroundColor: colors.card, borderRadius: 12, marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  label: { fontSize: 14, color: colors.foreground },
  value: { fontSize: 14, color: colors.mutedForeground },
  signOutButton: { backgroundColor: colors.destructive + '20', borderRadius: 12, padding: 16, alignItems: 'center' },
  signOutText: { fontSize: 16, fontWeight: '600', color: colors.destructive },
});