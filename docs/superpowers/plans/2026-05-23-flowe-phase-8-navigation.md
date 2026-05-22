# Flowe Phase 8: Navigation Integration Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement.

**Goal:** Connect all screens with proper navigation routing, integrate FAB with AddTransaction modal

**Tech Stack:** React Navigation Stack + Bottom Tabs

---

## Task 1: Update Main Tab Layout

**Files:** `src/app/(main)/_layout.tsx` (update)

The main tab layout needs to wire up all the stack screens. Since React Navigation v7 uses a different approach, we'll update the settings.tsx to use proper navigation.

---

## Task 2: Update Settings Screen with Navigation

**Files:** `src/app/(main)/settings.tsx` (update)

Wire up all settings items to their respective screens:
- Profile card → AccountSettings
- Change PIN → ChangePINScreen
- Fingerprint → SecuritySettings
- Auto-lock Timer → SecuritySettings
- Notifications → NotificationsSettings
- Manage Categories → CategoriesSettings
- Recurring Payments → placeholder
- Show on Home → placeholder
- Daily Reminder → placeholder
- Export Data → DataSettings
- Reset App → DataSettings

---

## Task 3: Add Pressable Handlers

Add onPress handlers to all SettingItem components to navigate to the appropriate screen.

---

## Task 4: Verify Build

```bash
cd C:\Users\jicoo\FloweApp && npx tsc --noEmit
```

Expected: No TypeScript errors

---

## Summary

After Phase 8:
- All settings items navigate to their respective screens
- Navigation is properly wired throughout the app
- AddTransaction modal ready to be connected to FAB

**Next phase:** Phase 9 - Final integration, FAB connection, mock data seeding