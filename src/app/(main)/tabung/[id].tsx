import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useEffect } from 'react';
import { colors } from '../../../theme';
import { useAccountStore } from '../../../stores';
import type { TabungAccount } from '../../../types';

type RoutePropType = RouteProp<{ TabungDetail: { tabungId: string } }, 'TabungDetail'>;

const iconMap: Record<string, string> = { piggy: '🐷', coin: '🪙', home: '🏠', gift: '🎁', car: '🚗', rocket: '🚀', palm: '🌴', building: '🏢', train: '🚂', target: '🎯' };

export default function TabungDetailScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation();
  const { tabungId } = route.params;
  const accounts = useAccountStore((s) => s.accounts);
  const tabung = accounts.find((a) => a.id === tabungId) as TabungAccount | undefined;

  const progressValue = useSharedValue(0);

  useEffect(() => {
    if (tabung) {
      const progress = Math.min((tabung.balance / tabung.target) * 100, 100);
      progressValue.value = withSpring(progress, { damping: 15, stiffness: 100 });
    }
  }, [tabung?.balance, tabung?.target]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    width: `${progressValue.value}%`,
  }));

  if (!tabung) return (
    <SafeAreaView style={styles.container}><Text style={styles.error}>Tabung not found</Text></SafeAreaView>
  );

  const remaining = tabung.target - tabung.balance;
  const daysLeft = Math.max(0, Math.ceil((new Date(tabung.toDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  const weeklyNeeded = daysLeft > 0 ? remaining / (daysLeft / 7) : remaining;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}><ChevronLeft size={24} color={colors.foreground} /></Pressable>
        <Text style={styles.title}>{tabung.name}</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.progressCard, { backgroundColor: tabung.color + '20' }]}>
          <Text style={styles.emoji}>{iconMap[tabung.icon] || '🐷'}</Text>
          <Text style={[styles.progressPercent, { color: tabung.color }]}>{Math.min((tabung.balance / tabung.target) * 100, 100).toFixed(0)}%</Text>
          <Text style={styles.progressLabel}>of RM {tabung.target.toLocaleString()}</Text>
          <View style={styles.progressBar}>
            <Animated.View style={[styles.progressFill, { backgroundColor: tabung.color }, animatedBarStyle]} />
          </View>
        </View>
        <View style={styles.statsGrid}>
          <View style={styles.stat}><Text style={styles.statValue}>RM {remaining.toLocaleString()}</Text><Text style={styles.statLabel}>Remaining</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>{daysLeft}</Text><Text style={styles.statLabel}>Days Left</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>RM {weeklyNeeded.toFixed(0)}/wk</Text><Text style={styles.statLabel}>Weekly Target</Text></View>
        </View>
        <View style={styles.actions}>
          <Pressable style={[styles.actionButton, { backgroundColor: colors.primary }]}><Text style={styles.actionButtonText}>Top Up</Text></Pressable>
          <Pressable style={[styles.actionButton, styles.actionButtonSecondary]}><Text style={styles.actionButtonTextSecondary}>Withdraw</Text></Pressable>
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
  progressCard: { borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 24 },
  emoji: { fontSize: 48, marginBottom: 12 },
  progressPercent: { fontSize: 36, fontWeight: '700', marginBottom: 4 },
  progressLabel: { fontSize: 14, color: colors.mutedForeground, marginBottom: 16 },
  progressBar: { width: '100%', height: 8, backgroundColor: colors.muted, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  stat: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 14, fontWeight: '700', color: colors.foreground, marginBottom: 4 },
  statLabel: { fontSize: 11, color: colors.mutedForeground },
  actions: { flexDirection: 'row', gap: 12 },
  actionButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  actionButtonSecondary: { backgroundColor: colors.card },
  actionButtonText: { fontSize: 16, fontWeight: '600', color: colors.primaryForeground },
  actionButtonTextSecondary: { fontSize: 16, fontWeight: '600', color: colors.foreground },
  error: { color: colors.destructive, textAlign: 'center', marginTop: 40 },
});