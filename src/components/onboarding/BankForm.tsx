import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Input, Button } from '../common';
import { colors } from '../../theme';

interface BankFormProps {
  onSubmit: (data: { bankName: string; last4Digits: string; openingBalance: string }) => void;
  onCancel: () => void;
}

const BANKS = [
  { id: 'maybank', name: 'Maybank', color: '#C5FF00' },
  { id: 'cimb', name: 'CIMB', color: '#ff4444' },
  { id: 'public', name: 'Public Bank', color: '#00d4ff' },
  { id: 'rhb', name: 'RHB', color: '#6bcf7f' },
  { id: 'hongleong', name: 'Hong Leong', color: '#ffd93d' },
  { id: 'amb', name: 'AmBank', color: '#ff9f43' },
  { id: 'uob', name: 'UOB', color: '#a55eea' },
  { id: 'citi', name: 'Citibank', color: '#8854d0' },
  { id: 'hsbc', name: 'HSBC', color: '#00a3e0' },
  { id: 'scb', name: 'Standard Chartered', color: '#1e90ff' },
  { id: 'ocbc', name: 'OCBC', color: '#ff6347' },
  { id: 'bsn', name: 'BSN', color: '#32cd32' },
  { id: 'other', name: 'Other Bank', color: '#808080' },
];

export function BankForm({ onSubmit, onCancel }: BankFormProps) {
  const [bankName, setBankName] = useState('');
  const [last4, setLast4] = useState('');
  const [balance, setBalance] = useState('');
  const [showBankList, setShowBankList] = useState(false);

  const handleSubmit = () => {
    if (!bankName || !last4 || !balance) return;
    onSubmit({ bankName, last4Digits: last4, openingBalance: balance });
  };

  const selectedBank = BANKS.find((b) => b.id === bankName);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Bank Account</Text>

      <Pressable
        onPress={() => setShowBankList(!showBankList)}
        style={styles.selectButton}
      >
        <Text style={styles.selectButtonText}>
          {selectedBank ? selectedBank.name : 'Select Bank'}
        </Text>
      </Pressable>

      {showBankList && (
        <View style={styles.bankList}>
          {BANKS.map((bank) => (
            <Pressable
              key={bank.id}
              onPress={() => {
                setBankName(bank.id);
                setShowBankList(false);
              }}
              style={styles.bankItem}
            >
              <View style={[styles.bankDot, { backgroundColor: bank.color }]} />
              <Text style={styles.bankName}>{bank.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Input
        label="Last 4 digits of account"
        value={last4}
        onChangeText={setLast4}
        placeholder="1234"
        keyboardType="numeric"
        maxLength={4}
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
          disabled={!bankName || !last4 || !balance}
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
  selectButton: {
    backgroundColor: colors.input,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  selectButtonText: {
    fontSize: 16,
    color: colors.foreground,
  },
  bankList: {
    maxHeight: 200,
    marginBottom: 16,
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  bankDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  bankName: {
    fontSize: 14,
    color: colors.foreground,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
});