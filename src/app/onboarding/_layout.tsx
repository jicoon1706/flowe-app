import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../../theme';

import NameScreen from './index';
import AccountsScreen from './accounts';
import DoneScreen from './done';

export type OnboardingStackParamList = {
  Name: undefined;
  Accounts: undefined;
  Done: undefined;
};

const Stack = createStackNavigator<OnboardingStackParamList>();

export default function OnboardingLayout() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Name" component={NameScreen} />
      <Stack.Screen name="Accounts" component={AccountsScreen} />
      <Stack.Screen name="Done" component={DoneScreen} />
    </Stack.Navigator>
  );
}
