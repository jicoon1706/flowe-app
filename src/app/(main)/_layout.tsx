import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../../theme';

// Tab screens
import HomeScreen from './index';
import CalendarScreen from './calendar';
import CashFlowScreen from './cashflow';
import SettingsScreen from './settings';

// Settings sub-screens
import AccountSettingsScreen from './settings/account';
import ChangePINScreen from './settings/change-pin';
import SecuritySettingsScreen from './settings/security';
import NotificationsSettingsScreen from './settings/notifications';
import CategoriesSettingsScreen from './settings/categories';
import DataSettingsScreen from './settings/data';

// Home sub-screens
import AccountDetailScreen from './account/[id]';
import TabungDetailScreen from './tabung/[id]';
import NewTabungScreen from './tabung/new';
import AnalysisScreen from './analysis';
import LearnScreen from './learn';
import NotificationsScreen from './notifications';

const Tab = createBottomTabNavigator();
const SettingsStack = createStackNavigator();
const HomeStack = createStackNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="AccountDetail" component={AccountDetailScreen} />
      <HomeStack.Screen name="TabungDetail" component={TabungDetailScreen} />
      <HomeStack.Screen name="NewTabung" component={NewTabungScreen} />
      <HomeStack.Screen name="Analysis" component={AnalysisScreen} />
      <HomeStack.Screen name="Learn" component={LearnScreen} />
      <HomeStack.Screen name="Notifications" component={NotificationsScreen} />
    </HomeStack.Navigator>
  );
}

function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator screenOptions={{ headerShown: false }}>
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} />
      <SettingsStack.Screen name="AccountSettings" component={AccountSettingsScreen} />
      <SettingsStack.Screen name="ChangePIN" component={ChangePINScreen} />
      <SettingsStack.Screen name="SecuritySettings" component={SecuritySettingsScreen} />
      <SettingsStack.Screen name="NotificationsSettings" component={NotificationsSettingsScreen} />
      <SettingsStack.Screen name="CategoriesSettings" component={CategoriesSettingsScreen} />
      <SettingsStack.Screen name="DataSettings" component={DataSettingsScreen} />
    </SettingsStack.Navigator>
  );
}

export default function MainLayout() {
  return (
    <View style={styles.container}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
        }}
      >
        <Tab.Screen name="Home" component={HomeStackNavigator} />
        <Tab.Screen name="Calendar" component={CalendarScreen} />
        <Tab.Screen name="CashFlow" component={CashFlowScreen} />
        <Tab.Screen name="Settings" component={SettingsStackNavigator} />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});