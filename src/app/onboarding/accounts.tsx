import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import {
  AccountTypeSelector,
  BankForm,
  TabungForm,
  WalletForm,
  AccountChip,
} from '../../components/onboarding';
import { Button } from '../../components/common';
import { colors } from '../../theme';
import { useAccountStore } from '../../stores';
import type { Account, BankAccount, TabungAccount, WalletAccount } from '../../types';

type OnboardingStackParamList = {
  Name: undefined;
  Accounts: undefined;
  Done: undefined;
};

type AccountFormType = 'bank' | 'tabung' | 'wallet' | null;

export default function AccountsScreen() {
  const navigation = useNavigation<StackNavigationProp<OnboardingStackParamList, 'Accounts'>>();
  const accounts = useAccountStore((s) => s.accounts);
  const addAccount = useAccountStore((s) => s.addAccount);
  const removeAccount = useAccountStore((s) => s.removeAccount);

  const [selectedType, setSelectedType] = useState<AccountFormType>(null);
  const [showForm, setShowForm] = useState(false);

  const handleTypeSelect = (type: 'bank' | 'tabung' | 'wallet') => {
    setSelectedType(type);
    setShowForm(true);
  };

  const handleAddBank = (data: { bankName: string; last4Digits: string; openingBalance: string }) => {
    const bankColors: Record<string, string> = {
      maybank: '#C5FF00',
      cimb: '#ff4444',
      public: '#00d4ff',
      rhb: '#6bcf7f',
      hongleong: '#ffd93d',
      amb: '#ff9f43',
      uob: '#a55eea',
      citi: '#8854d0',
      hsbc: '#00a3e0',
      scb: '#1e90ff',
      ocbc: '#ff6347',
      bsn: '#32cd32',
      other: '#808080',
    };

    const newAccount: BankAccount = {
      id: `bank_${Date.now()}`,
      type: 'bank',
      name: data.bankName,
      bankName: data.bankName,
      last4Digits: data.last4Digits,
      balance: parseFloat(data.openingBalance),
      color: bankColors[data.bankName] || '#C5FF00',
    };
    addAccount(newAccount);
    setShowForm(false);
    setSelectedType(null);
  };

  const handleAddTabung = (data: { name: string; target: string; icon: string; color: string }) => {
    const newAccount: TabungAccount = {
      id: `tabung_${Date.now()}`,
      type: 'tabung',
      name: data.name,
      target: parseFloat(data.target),
      balance: 0,
      fromDate: new Date().toISOString().split('T')[0],
      toDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      icon: data.icon,
      color: data.color,
    };
    addAccount(newAccount);
    setShowForm(false);
    setSelectedType(null);
  };

  const handleAddWallet = (data: { name: string; openingBalance: string }) => {
    const newAccount: WalletAccount = {
      id: `wallet_${Date.now()}`,
      type: 'wallet',
      name: data.name,
      balance: parseFloat(data.openingBalance),
      color: '#C5FF00',
    };
    addAccount(newAccount);
    setShowForm(false);
    setSelectedType(null);
  };

  const handleDone = () => {
    navigation.navigate('Done');
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedType(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Set Up Your Accounts</Text>
        {!showForm && (
          <Text style={styles.subtitle}>Choose account types to add</Text>
        )}
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {!showForm ? (
          <>
            <AccountTypeSelector
              selected={selectedType}
              onSelect={handleTypeSelect}
            />

            {accounts.length > 0 && (
              <View style={styles.accountsList}>
                <Text style={styles.sectionTitle}>Added Accounts</Text>
                {accounts.map((account) => (
                  <AccountChip
                    key={account.id}
                    account={account}
                    onRemove={() => removeAccount(account.id)}
                  />
                ))}
              </View>
            )}

            {accounts.length === 0 && (
              <Text style={styles.emptyText}>
                No accounts added yet. Select a type above to add one.
              </Text>
            )}
          </>
        ) : (
          <View>
            {selectedType === 'bank' && (
              <BankForm onSubmit={handleAddBank} onCancel={handleCancel} />
            )}
            {selectedType === 'tabung' && (
              <TabungForm onSubmit={handleAddTabung} onCancel={handleCancel} />
            )}
            {selectedType === 'wallet' && (
              <WalletForm onSubmit={handleAddWallet} onCancel={handleCancel} />
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {accounts.length > 0 && !showForm && (
          <Button
            title="Add Another Account"
            onPress={() => {}}
            variant="secondary"
            fullWidth
          />
        )}
        {accounts.length > 0 ? (
          <Button title="Done, Let's Go!" onPress={handleDone} fullWidth />
        ) : (
          <Button
            title="Skip for now"
            onPress={handleDone}
            variant="tertiary"
            fullWidth
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
  accountsList: {
    marginTop: 32,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.mutedForeground,
    marginBottom: 8,
  },
  emptyText: {
    marginTop: 32,
    textAlign: 'center',
    color: colors.mutedForeground,
    fontSize: 14,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 24,
    gap: 12,
  },
});