# 75 Soft Challenge Mobile App

## Overview

A 75-day wellness tracker mobile application built with React Native and Expo. The app helps users build healthy habits through a gentler version of the 75 Hard challenge, featuring daily habit tracking, progress visualization, and motivational elements. The design philosophy emphasizes a soft, encouraging aesthetic with gentle gradients, rounded corners, and pastel accent colors.

## Recent Changes (January 2026)

- **Multi-language support**: Added full internationalization (i18n) with 50 languages
  - Language switcher in header (globe icon on Dashboard)
  - Languages displayed with native names (e.g., "Türkçe", "日本語", "العربية")
  - Language preference persisted with AsyncStorage
  - Translated motivational quotes: 10 quotes per language that change with language selection
  - Translated default challenges: workout, water, reading, diet, alcohol challenges with localized names
  - `useLanguage` hook exported from LanguageContext for easy access to translations
- **Per-challenge 75-day timelines**: Each challenge now has its own independent start date and 75-day period
  - New utility functions: `getChallengeCompletedDays`, `getChallengeDaysRemaining`, `getChallengeCurrentDay`, `isDateInChallengeRange`
- **Challenge reset functionality**: Users can reset individual challenge counters from the edit screen
  - Resets start date to today and clears all progress for that challenge
- **Date navigation in Today screen**: Users can browse previous/future dates with arrow buttons
  - Locale-aware date formatting based on selected language
- Implemented full 75 Soft Challenge tracker with 4-tab navigation
- Added custom challenge creation, editing, and deletion
- Built progress ring with animated SVG
- Created 75-day calendar grid for progress visualization
- Added streak tracking and completion statistics
- Implemented daily habit checkboxes with haptic feedback
- Added motivational quote rotation
- Created milestone badges system
- Floating action button for quick challenge creation

## User Preferences

- Preferred communication style: Simple, everyday language
- Turkish language support preferred

## System Architecture

### Frontend Architecture

**Framework**: React Native with Expo SDK 54, using the new architecture with React 19.1

**Navigation**: React Navigation v7 with a hybrid structure:
- Root stack navigator containing main tab navigator and modal screens
- Bottom tab navigator with 4 tabs: Dashboard, Today, Progress, Profile
- Each tab has its own native stack navigator for nested screens
- ChallengeEditor presented as modal for creating/editing challenges
- Tab bar uses blur effects on iOS for translucent appearance

**State Management**:
- React Context (`AppDataContext`) for global app data (challenges, daily logs, profile)
- Custom `useAppData` hook for CRUD operations
- Local state with useState for screen-specific UI state

**Data Persistence**:
- AsyncStorage for local-first data storage
- All challenge progress stored locally without requiring authentication
- Default 5 challenges pre-populated on first launch (workout, water, reading, diet, no alcohol)

**Key Features**:
- Progress ring showing days completed out of 75
- Daily habit checkboxes for each challenge
- 75-day calendar grid with color-coded status
- Streak tracking (current and longest)
- Milestone badges (7, 14, 30, 45, 60, 75 days)
- Motivational quotes rotating daily
- Custom challenge creation with rewards

**Styling Approach**:
- Custom theme system with light/dark mode support via `useColorScheme`
- Centralized constants for colors, spacing, typography in `constants/theme.ts`
- Primary color: #8B7EC8 (soft lavender)
- Accent color: #FFB6C1 (soft pink)
- Success color: #6FCF97 (soft green)
- Nunito font family for friendly typography
- Reanimated 2 for spring-based animations
- Expo Haptics for tactile feedback

### Backend Architecture

**Server**: Express.js v5 with TypeScript, running on Node.js (not currently used for this MVP)

**Current Storage Implementation**:
- Mobile app uses local AsyncStorage exclusively
- No backend API calls needed for MVP functionality

### File Structure

```
client/
├── App.tsx                    # Root component with providers
├── components/
│   ├── Button.tsx             # Animated button component
│   ├── Card.tsx               # Themed card component
│   ├── CalendarGrid.tsx       # 75-day progress calendar
│   ├── ChallengeCard.tsx      # Challenge display with progress
│   ├── CheckboxItem.tsx       # Daily habit checkbox
│   ├── EmptyState.tsx         # Empty state with illustration
│   ├── ErrorBoundary.tsx      # Error handling
│   ├── HeaderTitle.tsx        # App title with icon
│   ├── LanguageSwitcher.tsx   # Language selection modal
│   ├── LoadingScreen.tsx      # Loading spinner
│   ├── ProgressRing.tsx       # Animated circular progress
│   ├── QuoteCard.tsx          # Motivational quote display
│   ├── StatCard.tsx           # Statistics card
│   └── ThemedText/View.tsx    # Theme-aware components
├── constants/
│   └── theme.ts               # Colors, spacing, typography
├── context/
│   ├── AppDataContext.tsx     # Global state provider
│   └── LanguageContext.tsx    # i18n context with language switching
├── hooks/
│   ├── useAppData.ts          # Data management hook
│   ├── useTheme.ts            # Theme access hook
│   └── useScreenOptions.ts    # Navigation options
├── lib/
│   ├── storage.ts             # AsyncStorage utilities and challenge functions
│   └── i18n.ts                # Translations for 50 languages
├── navigation/
│   ├── RootStackNavigator.tsx # Root navigation
│   ├── MainTabNavigator.tsx   # Tab bar navigation
│   └── *StackNavigator.tsx    # Per-tab navigators
├── screens/
│   ├── DashboardScreen.tsx    # Main overview
│   ├── TodayScreen.tsx        # Daily checkboxes
│   ├── ProgressScreen.tsx     # Calendar & stats
│   ├── ProfileScreen.tsx      # User settings
│   └── ChallengeEditorScreen.tsx # Create/edit modal
└── types/
    └── challenge.ts           # TypeScript interfaces
```

## External Dependencies

### Key NPM Packages

**Mobile/UI**:
- `expo-blur`: Tab bar blur effects
- `expo-haptics`: Touch feedback
- `expo-image`: Optimized image loading
- `react-native-reanimated`: Smooth animations
- `react-native-svg`: Progress ring graphics
- `@expo-google-fonts/nunito`: Custom typography

**Navigation**:
- `@react-navigation/native`: Core navigation
- `@react-navigation/bottom-tabs`: Tab navigation
- `@react-navigation/native-stack`: Stack navigation

**Data Layer**:
- `@react-native-async-storage/async-storage`: Local persistence

## Running the App

1. Start Frontend: `npm run expo:dev` (runs on port 8081)
2. Scan QR code with Expo Go app on mobile device
3. Or open web version at http://localhost:8081

## Design Guidelines

See `design_guidelines.md` for detailed design specifications including:
- Color palette
- Typography scale
- Component specifications
- Screen layouts
