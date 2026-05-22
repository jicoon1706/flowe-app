import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../../theme';

import WelcomeScreen from './index';
import CreatePINScreen from './create-pin';
import ConfirmPINScreen from './confirm-pin';
import FingerprintScreen from './fingerprint';
import SuccessScreen from './success';

export type AuthStackParamList = {
  Welcome: undefined;
  CreatePIN: undefined;
  ConfirmPIN: { pin: string };
  Fingerprint: undefined;
  Success: undefined;
};

const Stack = createStackNavigator<AuthStackParamList>();

export default function AuthLayout() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="CreatePIN" component={CreatePINScreen} />
      <Stack.Screen name="ConfirmPIN" component={ConfirmPINScreen} />
      <Stack.Screen name="Fingerprint" component={FingerprintScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
    </Stack.Navigator>
  );
}