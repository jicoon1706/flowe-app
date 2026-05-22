import { View, ActivityIndicator } from 'react-native';
import { colors } from '../../theme';

export function LoadingSpinner({ size = 'large' }: { size?: 'small' | 'large' }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
}

export function InlineSpinner({ size = 'small' }: { size?: 'small' | 'large' }) {
  return (
    <View style={{ padding: 8 }}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
}