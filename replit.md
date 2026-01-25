# 75 Soft Challenge Mobile App

## Overview

A 75-day wellness tracker mobile application built with React Native and Expo. The app helps users build healthy habits through a gentler version of the 75 Hard challenge, featuring daily habit tracking, progress visualization, and motivational elements. The design philosophy emphasizes a soft, encouraging aesthetic with gentle gradients, rounded corners, and pastel accent colors.

## Recent Changes (January 2026)

- **Dark/Light Theme Toggle**: Full theme switching support
  - Theme toggle button in left header (sun/moon icon)
  - Theme persists in AsyncStorage under `@75soft_theme` key
  - Uses `ThemeContext` for global theme state
- **Profile Photo Upload**: Camera badge on avatar for photo selection
  - Uses `expo-image-picker` for media library access
  - Permission handling with user-friendly alerts
  - Photo URI stored in profile data
- **75 Soft Preset Button**: One-tap to add all 5 default challenges (workout, water, reading, diet, no alcohol)
  - Displayed on empty state Dashboard for quick start
- **Streak Badges System**: Visual badges showing current streaks for each challenge
  - Displayed on Dashboard with zap icon and streak count
  - Badges calculated using `getChallengeStreakBadges` function
- **Personalized Motivational Quotes**: QuoteCard adapts based on user progress
  - Award icon + success color when all tasks completed
  - Zap icon when streak >= 7 days
  - Star icon when completed days >= 30
  - Trending-up icon for partial daily completion
  - Heart icon for default state
- **Today Screen**: Simple checkbox confirmation for all challenges
  - Date navigation with previous/next arrows
  - Locale-aware date formatting
  - Direct toggle for all challenge types (no incremental progress)
- **Progress Screen Analytics**:
  - Weekly trend comparison (this week vs last week)
  - Weakest challenge insights with improvement tips
  - Interactive calendar with day detail modal
- **Multi-language support**: Full i18n with 50 languages
  - Language switcher in header (globe icon - right position)
  - Transparent overlay modal for language selection
  - Translated quotes, challenges, and UI elements
  - `useLanguage` hook for easy access
- **Per-challenge 75-day timelines**: Independent start date per challenge
- **Challenge reset**: Reset individual challenge progress from edit screen
- Full 4-tab navigation: Dashboard, Today, Progress, Profile
- Progress ring with animated SVG visualization
- Haptic feedback on interactions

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
