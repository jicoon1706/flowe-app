import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Input, Button } from '../common';
import { colors } from '../../theme';

interface WalletFormProps {
  onSubmit: (data: { name: string; openingBalance: string }) => void;
  onCancel: () => void;
}

export function WalletForm({ onSubmit, onCancel }: WalletFormProps) {
  const [name, setName] = useState('');
  const [balance, setBalance] = useState('');

  const handleSubmit = () => {
    if (!name || !balance) return;
    onSubmit({ name, openingBalance: balance });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Wallet</Text>

      <Input
        label="Wallet Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g., Cash Wallet"
      />

      <Input
        label="Opening Balance (RM)"
        value={balance}
        onChangeText={setBalance}
        placeholder="0.00"
        keyboardType="numeric"
      />

      <View style={styles.buttons}>
        <Button title="Cancel" onPress={onCancel} variant="tertiary" />
        <Button
          title="Add Account"
          onPress={handleSubmit}
          disabled={!name || !balance}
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
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
});