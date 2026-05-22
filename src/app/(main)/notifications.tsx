import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCheck } from 'lucide-react-native';
import { colors } from '../../theme';

const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'Cash Flow Alert', message: 'You reached Rich pattern this month!', time: '2h ago', unread: true, emoji: '💎' },
  { id: '2', title: 'Expense Recorded', message: 'RM 24.50 — Food & Drink saved', time: '5h ago', unread: true, emoji: '💸' },
  { id: '3', title: 'Income Received', message: 'RM 3,500 — Salary → Maybank', time: 'Yesterday', unread: false, emoji: '💰' },
  { id: '4', title: 'Tabung Reminder', message: 'Tabung Raya — Goal RM 500', time: '2 days ago', unread: false, emoji: '🐷' },
];

export default function NotificationsScreen() {
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => n.unread).length;

  const renderNotification = (n: typeof MOCK_NOTIFICATIONS[0]) => (
    <Pressable key={n.id} style={[styles.notificationCard, n.unread && styles.notificationUnread]}>
      <Text style={styles.emoji}>{n.emoji}</Text>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{n.title}</Text>
        <Text style={styles.notificationMessage}>{n.message}</Text>
        <Text style={styles.notificationTime}>{n.time}</Text>
      </View>
      {n.unread && <View style={styles.unreadDot} />}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Notifications</Text>
          {unreadCount > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{unreadCount}</Text></View>}
        </View>
        <Pressable style={styles.markAllButton}>
          <CheckCheck size={20} color={colors.primary} />
          <Text style={styles.markAllText}>Mark all read</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>TODAY</Text>
        {MOCK_NOTIFICATIONS.filter((n) => n.time === '2h ago' || n.time === '5h ago').map(renderNotification)}
        <Text style={styles.sectionTitle}>EARLIER</Text>
        {MOCK_NOTIFICATIONS.filter((n) => n.time === 'Yesterday' || n.time === '2 days ago').map(renderNotification)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  badge: { backgroundColor: colors.primary, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 12, fontWeight: '600', color: colors.primaryForeground },
  markAllButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  markAllText: { fontSize: 14, color: colors.primary },
  content: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 12, textTransform: 'uppercase' },
  notificationCard: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 8, gap: 12 },
  notificationUnread: { backgroundColor: colors.card },
  emoji: { fontSize: 24 },
  notificationContent: { flex: 1 },
  notificationTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 2 },
  notificationMessage: { fontSize: 13, color: colors.mutedForeground, marginBottom: 4 },
  notificationTime: { fontSize: 11, color: colors.mutedForeground },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, alignSelf: 'flex-start', marginTop: 4 },
});