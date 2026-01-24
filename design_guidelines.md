# 75 Soft Challenge Mobile App - Design Guidelines

## Brand Identity

**Purpose**: A 75-day wellness tracker that makes building healthy habits feel achievable and rewarding, not punishing.

**Aesthetic Direction**: **Soft & Encouraging** - Gentle gradients, rounded corners, breathing room, pastel accent colors. This is the "soft" challenge, not the hardcore version, so the design should feel supportive and approachable, never intimidating.

**Memorable Element**: A circular progress ring showing days completed out of 75, always visible, celebrating incremental progress.

## Navigation Architecture

**Root Navigation**: Tab Bar (4 tabs)
- **Dashboard** - Overview of all active challenges and progress
- **Today** - Daily habit checkboxes and quick logging
- **Progress** - 75-day calendar and statistics
- **Profile** - Settings, rewards, motivational quotes

**Auth**: None. Local storage only with optional Profile customization.

## Screen-by-Screen Specifications

### 1. Dashboard Tab
**Purpose**: Quick overview of challenge progress and motivation.

**Layout**:
- Transparent header with app title "75 Soft"
- ScrollView root with top inset: headerHeight + Spacing.xl, bottom: tabBarHeight + Spacing.xl
- Components:
  - Hero card: Circular progress ring (days completed/75) with percentage
  - "Days Remaining" counter
  - Motivational quote card (rotates daily)
  - Active challenges list (cards showing each challenge with mini progress bar)
  - Empty state if no challenges: illustration with "Start Your Journey" CTA

### 2. Today Tab
**Purpose**: Log daily habits with simple checkboxes.

**Layout**:
- Transparent header with date picker (allows viewing past days)
- ScrollView root, same insets as Dashboard
- Components:
  - Date display (large, friendly typography)
  - Challenge checklist: Each challenge as a card with checkbox, title, description
  - Floating "Complete Day" button (bottom right) - only active when all checked
  - Empty state: "No challenges yet" with illustration

### 3. Progress Tab
**Purpose**: Visualize 75-day journey and stats.

**Layout**:
- Transparent header with title "Progress"
- ScrollView root, same insets
- Components:
  - 75-day calendar grid (color-coded: completed/skipped/upcoming)
  - Stats cards: Current streak, longest streak, completion rate
  - Per-challenge breakdown (accordion/expandable sections)
  - Empty state: "Start tracking to see progress"

### 4. Profile Tab
**Purpose**: Settings, rewards, personalization.

**Layout**:
- Transparent header with title "Profile"
- ScrollView root, same insets
- Components:
  - Avatar (user-customizable, 1 preset provided)
  - Display name field
  - "My Rewards" section (list of unlocked rewards based on milestones)
  - Settings: Theme toggle (light/dark), notification preferences
  - "Manage Challenges" button → navigates to challenge editor

### 5. Challenge Editor (Modal)
**Purpose**: Create/edit custom challenges.

**Layout**:
- Modal presentation with non-transparent header
- Header: Cancel (left), "Save" (right, primary color)
- Scrollable form, top inset: Spacing.xl, bottom: insets.bottom + Spacing.xl
- Fields:
  - Challenge name
  - Description
  - Start date picker
  - Reward text field
  - Delete button (if editing existing)

## Color Palette

**Primary**: #8B7EC8 (soft lavender - calming, encouraging)
**Secondary**: #B4A5D9 (lighter lavender for cards)
**Background**: #FAFAFA (light) / #1C1C1E (dark)
**Surface**: #FFFFFF (light) / #2C2C2E (dark)
**Text Primary**: #1A1A1A (light) / #F5F5F5 (dark)
**Text Secondary**: #6B6B6B (light) / #ABABAB (dark)
**Success**: #6FCF97 (soft green for completed days)
**Accent**: #FFB6C1 (soft pink for rewards/milestones)

## Typography

**Font**: Nunito (Google Font - friendly, approachable)
- **Display**: Nunito Bold, 32px (Dashboard hero numbers)
- **Heading**: Nunito SemiBold, 20px (Screen titles, card headers)
- **Body**: Nunito Regular, 16px (Descriptions, list items)
- **Caption**: Nunito Regular, 14px (Metadata, secondary info)

## Visual Design

- **Corner Radius**: 16px for cards, 24px for buttons
- **Spacing**: 8px base unit (xl: 24px, l: 16px, m: 12px, s: 8px)
- **Cards**: Soft drop shadows (shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.05, shadowRadius: 4)
- **Floating Button**: shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- **Checkboxes**: Large (32x32), rounded, with satisfying animation on check
- **Progress Ring**: 8px stroke width, gradient from primary to accent

## Assets to Generate

1. **icon.png** - App icon: Circular "75" badge with subtle gradient
2. **splash-icon.png** - Same as app icon for launch screen
3. **empty-dashboard.png** - Gentle illustration: person holding clipboard, warm pastel colors (Dashboard empty state)
4. **empty-today.png** - Illustration: person stretching, peaceful (Today tab empty state)
5. **empty-progress.png** - Illustration: upward trending line with stars, encouraging (Progress tab empty state)
6. **avatar-default.png** - Simple, friendly avatar silhouette in primary color circle (Profile preset)
7. **milestone-badge.png** - Star/trophy icon for rewards (Profile rewards section)

**Style Note**: All illustrations should use soft gradients from primary (#8B7EC8) to accent (#FFB6C1), rounded shapes, and minimal detail. Think "supportive friend" not "drill sergeant."