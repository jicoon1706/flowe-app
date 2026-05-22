import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Input, Button } from '../common';
import { colors } from '../../theme';
import { TABUNG_ICONS, TABUNG_COLORS } from '../../utils/constants';

interface TabungFormProps {
  onSubmit: (data: { name: string; target: string; icon: string; color: string }) => void;
  onCancel: () => void;
}

export function TabungForm({ onSubmit, onCancel }: TabungFormProps) {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(TABUNG_ICONS[0]);
  const [selectedColor, setSelectedColor] = useState(TABUNG_COLORS[0]);

  const handleSubmit = () => {
    if (!name || !target) return;
    onSubmit({ name, target, icon: selectedIcon, color: selectedColor });
  };

  const iconMap: Record<string, string> = {
    piggy: '🐷',
    coin: '🪙',
    home: '🏠',
    gift: '🎁',
    car: '🚗',
    rocket: '🚀',
    palm: '🌴',
    building: '🏢',
    train: '🚂',
    target: '🎯',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Tabung Goal</Text>

      <Input
        label="Tabung Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g., Holiday Fund"
      />

      <Input
        label="Target Amount (RM)"
        value={target}
        onChangeText={setTarget}
        placeholder="500"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Select Icon</Text>
      <View style={styles.iconGrid}>
        {TABUNG_ICONS.map((icon) => (
          <Pressable
            key={icon}
            onPress={() => setSelectedIcon(icon)}
            style={[
              styles.iconButton,
              selectedIcon === icon && styles.iconButtonSelected,
            ]}
          >
            <Text style={styles.iconEmoji}>{iconMap[icon]}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Select Color</Text>
      <View style={styles.colorGrid}>
        {TABUNG_COLORS.map((color) => (
          <Pressable
            key={color}
            onPress={() => setSelectedColor(color)}
            style={[
              styles.colorButton,
              { backgroundColor: color },
              selectedColor === color && styles.colorButtonSelected,
            ]}
          />
        ))}
      </View>

      <View style={styles.buttons}>
        <Button title="Cancel" onPress={onCancel} variant="tertiary" />
        <Button
          title="Add Account"
          onPress={handleSubmit}
          disabled={!name || !target}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: 8,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.input,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  iconEmoji: {
    fontSize: 24,
  },
  colorGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  colorButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorButtonSelected: {
    borderWidth: 3,
    borderColor: colors.foreground,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
});