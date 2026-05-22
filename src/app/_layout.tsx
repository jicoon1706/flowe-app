import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../stores';
import { BottomNav } from '../components/common';
import { colors } from '../theme';
import type { AppStage } from '../types';
import AuthLayout from './auth/_layout';
import OnboardingLayout from './onboarding/_layout';

// Placeholder screens - will be built in later phases
function HomeScreen() {
  return null;
}

function CalendarScreen() {
  return null;
}

function CashFlowScreen() {
  return null;
}

function SettingsScreen() {
  return null;
}

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="CashFlow" component={CashFlowScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AuthSetup" component={AuthLayout} />
    </Stack.Navigator>
  );
}

function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingLayout} />
    </Stack.Navigator>
  );
}

export default function AppLayout() {
  const stage = useAuthStore((s) => s.stage);

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.card,
            text: colors.foreground,
            border: colors.border,
            notification: colors.primary,
          },
          fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '700' },
            heavy: { fontFamily: 'System', fontWeight: '800' },
          },
        }}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {stage === 'auth' && (
            <Stack.Screen name="Auth" component={AuthStack} />
          )}
          {stage === 'onboarding' && (
            <Stack.Screen name="Onboarding" component={OnboardingStack} />
          )}
          {stage === 'app' && (
            <Stack.Screen name="Main" component={MainTabs} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
