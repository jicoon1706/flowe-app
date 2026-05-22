# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

FloweApp is a React Native (Expo) mobile finance management app. The app guides users through:
1. **Auth stage**: PIN creation + optional fingerprint setup
2. **Onboarding stage**: Account type selection (Bank, Tabung, Wallet)
3. **App stage**: Main screens (Home, Calendar, CashFlow, Settings)

## Commands

```bash
npm start        # Start Expo development server
npm run android  # Build and run on Android
npm run ios      # Build and run on iOS
npm run web      # Start web version
```

## Architecture

### App Stage Navigation (src/app/_layout.tsx)
Root layout reads `useAuthStore().stage` ('auth' | 'onboarding' | 'app') and renders the appropriate Stack Navigator. Each stage has its own layout file:
- Auth → `src/app/auth/_layout.tsx`
- Onboarding → `src/app/onboarding/_layout.tsx`
- App → `src/app/(main)/_layout.tsx`

### Navigation Structure
- **Main tabs** (hidden tab bar): Home, Calendar, CashFlow, Settings
- **HomeStack**: Home → AccountDetail, TabungDetail, NewTabung, Analysis, Learn, Notifications
- **SettingsStack**: Settings → AccountSettings, ChangePIN, SecuritySettings, NotificationsSettings, CategoriesSettings, DataSettings

### State Management (Zustand)
- `useAuthStore` - auth stage, PIN, fingerprint, user name (persisted)
- `useAccountStore` - accounts (Bank, Tabung, Wallet)
- `useTransactionStore` - transactions
- All stores use AsyncStorage via zustand/middleware persist

### Theme (src/theme/index.ts)
Dark theme with green accent (#C5FF00). Used via tailwind classes with nativewind.

## Tech Stack

- **Framework**: Expo SDK 56 / React Native 0.85.3
- **Styling**: NativeWind (Tailwind CSS v3)
- **Navigation**: React Navigation 7 (stack + bottom tabs)
- **State**: Zustand 5 with persist middleware
- **Storage**: AsyncStorage
- **Crypto**: expo-crypto, expo-secure-store, expo-local-authentication

## Key Types (src/types/index.ts)

- `Account` - union type: `BankAccount | TabungAccount | WalletAccount`
- `Transaction` - with recurring rules support
- `AppStage` - 'auth' | 'onboarding' | 'app'