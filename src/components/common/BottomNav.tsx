import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Calendar, Plus, DollarSign, Settings } from 'lucide-react-native';
import { colors } from '../../theme';

type TabId = 'home' | 'calendar' | 'cashflow' | 'settings';

interface BottomNavProps {
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
  onAddPress: () => void;
}

const tabs: { id: TabId; icon: typeof Home; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'cashflow', icon: DollarSign, label: 'Cash Flow' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function BottomNav({ currentTab, onTabChange, onAddPress }: BottomNavProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || 16 }]}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            style={styles.tab}
          >
            <Icon
              size={24}
              color={isActive ? colors.primary : colors.mutedForeground}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <Text
              style={[
                styles.label,
                isActive && styles.labelActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
      <Pressable
        onPress={onAddPress}
        style={styles.centerButton}
      >
        <View style={styles.fab}>
          <Plus size={28} color={colors.primaryForeground} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
    paddingHorizontal: 8,
    justifyContent: 'space-around',
    alignItems: 'flex-start',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  label: {
    fontSize: 11,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  labelActive: {
    color: colors.primary,
  },
  centerButton: {
    flex: 1,
    alignItems: 'center',
    marginTop: -24,
  },
  fab: {
    backgroundColor: colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
