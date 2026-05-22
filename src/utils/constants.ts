export const CURRENCY = 'RM';
export const CURRENCY_SYMBOL = 'RM ';

export const PIN_LENGTH = 6;

export const TABUNG_ICONS = [
  'piggy', 'coin', 'home', 'gift', 'car', 'rocket',
  'palm', 'building', 'train', 'target',
];

export const TABUNG_COLORS = [
  '#C5FF00', '#00d4ff', '#ff6b6b', '#ffd93d',
  '#6bcf7f', '#ff9f43', '#a55eea', '#8854d0',
];

export const BANK_COLORS: Record<string, string> = {
  maybank: '#C5FF00',
  cimb: '#ff4444',
  public: '#00d4ff',
  rhb: '#6bcf7f',
  hongleong: '#ffd93d',
  ambulatory: '#ff9f43',
  default: '#C5FF00',
};

export const STORAGE_KEYS = {
  AUTH_PIN: 'flowe_pin',
  AUTH_FINGERPRINT: 'flowe_fingerprint',
  USER_NAME: 'flowe_user_name',
  ONBOARDING_DONE: 'flowe_onboarding_done',
  ACCOUNTS: 'flowe_accounts',
  TRANSACTIONS: 'flowe_transactions',
};
