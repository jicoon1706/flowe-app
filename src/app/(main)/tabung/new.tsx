import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { colors } from '../../../theme';
import { Input, Button } from '../../../components/common';
import { useAccountStore } from '../../../stores';
import { TABUNG_ICONS, TABUNG_COLORS } from '../../../utils/constants';
import type { TabungAccount } from '../../../types';

const TEMPLATES = [
  { id: 'emergency', label: 'Emergency Fund', icon: '🆘' },
  { id: 'raya', label: 'Tabung Raya', icon: '🎉' },
  { id: 'holiday', label: 'Holiday', icon: '✈️' },
  { id: 'gadget', label: 'New Gadget', icon: '📱' },
];
const iconMap: Record<string, string> = { piggy: '🐷', coin: '🪙', home: '🏠', gift: '🎁', car: '🚗', rocket: '🚀', palm: '🌴', building: '🏢', train: '🚂', target: '🎯' };

export default function NewTabungScreen() {
  const navigation = useNavigation();
  const addAccount = useAccountStore((s) => s.addAccount);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('piggy');
  const [selectedColor, setSelectedColor] = useState(TABUNG_COLORS[0]);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<{ name?: string; target?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; target?: string } = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!target || parseFloat(target) <= 0) newErrors.target = 'Enter a valid amount';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = () => {
    if (!validate()) return;
    const newTabung: TabungAccount = {
      id: `tabung_${Date.now()}`,
      type: 'tabung',
      name,
      target: parseFloat(target),
      balance: 0,
      fromDate: new Date().toISOString().split('T')[0],
      toDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      icon: selectedIcon,
      color: selectedColor,
    };
    addAccount(newTabung);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}><ChevronLeft size={24} color={colors.foreground} /></Pressable>
        <Text style={styles.title}>New Tabung</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {step === 1 && (
          <>
            <Text style={styles.sectionTitle}>Choose a template</Text>
            <View style={styles.templates}>
              {TEMPLATES.map((t) => (
                <Pressable key={t.id} style={styles.template}>
                  <Text style={styles.templateEmoji}>{t.icon}</Text>
                  <Text style={styles.templateLabel}>{t.label}</Text>
                </Pressable>
              ))}
              <Pressable style={styles.template}>
                <Text style={styles.templateEmoji}>✨</Text>
                <Text style={styles.templateLabel}>Start from Scratch</Text>
              </Pressable>
            </View>
          </>
        )}
        {step === 2 && (
          <>
            <Input
              label="Tabung Name"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
              }}
              placeholder="e.g., Holiday Fund"
              error={errors.name}
            />
            <Input
              label="Target Amount (RM)"
              value={target}
              onChangeText={(text) => {
                setTarget(text);
                if (errors.target) setErrors((e) => ({ ...e, target: undefined }));
              }}
              placeholder="500"
              keyboardType="numeric"
              error={errors.target}
            />
            <Text style={styles.sectionTitle}>Select Icon</Text>
            <View style={styles.iconGrid}>
              {TABUNG_ICONS.map((icon) => (
                <Pressable key={icon} onPress={() => setSelectedIcon(icon)} style={[styles.iconButton, selectedIcon === icon && styles.iconButtonSelected]}>
                  <Text style={styles.iconEmoji}>{iconMap[icon]}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.sectionTitle}>Select Color</Text>
            <View style={styles.colorGrid}>
              {TABUNG_COLORS.map((color) => (
                <Pressable key={color} onPress={() => setSelectedColor(color)} style={[styles.colorButton, { backgroundColor: color }, selectedColor === color && styles.colorButtonSelected]} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
      <View style={styles.footer}>
        {step === 1 && <Button title="Next" onPress={() => setStep(2)} fullWidth />}
        {step === 2 && (
          <View style={styles.footerButtons}>
            <Button title="Back" onPress={() => setStep(1)} variant="secondary" />
            <Button title="Create Tabung" onPress={handleCreate} fullWidth disabled={!name || !target} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { padding: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  content: { padding: 16, flex: 1 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground, marginBottom: 12, marginTop: 16 },
  templates: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  template: { width: '47%', backgroundColor: colors.card, borderRadius: 16, padding: 20, alignItems: 'center' },
  templateEmoji: { fontSize: 32, marginBottom: 8 },
  templateLabel: { fontSize: 12, fontWeight: '500', color: colors.foreground, textAlign: 'center' },
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  iconButton: { width: 48, height: 48, borderRadius: 12, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  iconButtonSelected: { borderWidth: 2, borderColor: colors.primary },
  iconEmoji: { fontSize: 24 },
  colorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  colorButton: { width: 40, height: 40, borderRadius: 20 },
  colorButtonSelected: { borderWidth: 3, borderColor: colors.foreground },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: colors.border },
  footerButtons: { flexDirection: 'row', gap: 12 },
});