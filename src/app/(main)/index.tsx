import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Lock } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { AffirmationCard, BalanceBanner, AccountCards, RecentTransactions } from '../../components/home';
import { colors } from '../../theme';
import { useAuthStore } from '../../stores';
import type { Account, TabungAccount } from '../../types';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const name = useAuthStore((s) => s.name) || 'there';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handleSelectAccount = (account: Account) => {
    navigation.navigate('AccountDetail', { accountId: account.id });
  };

  const handleSelectTabung = (tabung: TabungAccount) => {
    navigation.navigate('TabungDetail', { tabungId:tabung.id });
  };

  const handleSeeAll = () => {
    navigation.navigate('Calendar');
  };

  const handleNotifications = () => {
    navigation.navigate('Notifications');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text style={styles.greetingText}>{getGreeting()}</Text>
            <Text style={styles.nameText}>{name}</Text>
          </View>
          <View style={styles.headerIcons}>
            <Pressable onPress={handleNotifications}>
              <Bell size={24} color={colors.foreground} />
            </Pressable>
            <Lock size={24} color={colors.foreground} />
          </View>
        </View>

        <View style={styles.content}>
          <AffirmationCard />
          <BalanceBanner />
          <AccountCards onSelectAccount={handleSelectAccount} onSelectTabung={handleSelectTabung} />
          <RecentTransactions onSeeAll={handleSeeAll} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 16, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  greeting: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  greetingText: { fontSize: 16, color: colors.mutedForeground },
  nameText: { fontSize: 16, fontWeight: '600', color: colors.foreground },
  headerIcons: { flexDirection: 'row', gap: 16 },
  content: { flex: 1 },
});