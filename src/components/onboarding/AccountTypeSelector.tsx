import { View, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme';

type AccountType = 'bank' | 'tabung' | 'wallet';

interface AccountTypeSelectorProps {
  selected: AccountType | null;
  onSelect: (type: AccountType) => void;
}

const accountTypes: { id: AccountType; label: string; icon: string }[] = [
  { id: 'bank', label: 'Bank', icon: '🏦' },
  { id: 'tabung', label: 'Tabung', icon: '🐷' },
  { id: 'wallet', label: 'Wallet', icon: '👛' },
];

export function AccountTypeSelector({ selected, onSelect }: AccountTypeSelectorProps) {
  return (
    <View style={styles.container}>
      {accountTypes.map((type) => (
        <Pressable
          key={type.id}
          onPress={() => onSelect(type.id)}
          style={[
            styles.chip,
            selected === type.id && styles.chipSelected,
          ]}
        >
          <Text style={styles.chipIcon}>{type.icon}</Text>
          <Text
            style={[
              styles.chipLabel,
              selected === type.id && styles.chipLabelSelected,
            ]}
          >
            {type.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '20',
  },
  chipIcon: {
    fontSize: 20,
  },
  chipLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.foreground,
  },
  chipLabelSelected: {
    color: colors.primary,
  },
});