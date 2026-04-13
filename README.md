# Matiks — Animated Score Reveal & Combo Streak UI

A production-quality post-game score reveal screen for **Matiks**, built with **React Native (Expo)** and **Reanimated 4**.

Designed to replicate the Matiks app's dark theme with lime-green accent (`#AEF359`) for an immersive, competitive-gaming feel.

## Features

### Core Animations (Reanimated)
- **Score Counter** — Animates from 0 → 2840 with `withSequence` overshoot (ticks past target, settles back)
- **Combo Streak Badge** — Bounce entry (`scale: 0 → 1.15 → 1.0`) via `withSpring` + gentle flame pulse with `withRepeat`
- **Rank Reveal** — Slides up from below fold with fade, staggered 200ms after score completes using `withDelay`
- **Share Button** — Looping shimmer/glint effect via `withRepeat` + scale-down/up haptic feedback on press

### Extra Animations
- **Confetti Burst** — 55 particles with randomized trajectory, rotation, and fade-out (pure Reanimated, no Skia)
- **Background Particles** — Floating ambient dots with drift and opacity pulse
- **Player VS Header** — Slide-in from left/right with bounce + VS lightning bolt pop
- **Performance Stars** — 5-star rating with staggered pop-in
- **Stat Cards** — Accuracy, Speed, Solved with staggered slide-up entry
- **XP Progress Bar** — Animated fill from current XP to new XP with level badge

### Constraints Met
- ✅ **Reanimated 4** — `useSharedValue`, `useAnimatedStyle`, `withSpring`, `withTiming`, `withSequence`, `withRepeat`, `withDelay`
- ✅ **No third-party animation libraries** — No Lottie, no Skia
- ✅ **No `setState` inside animation callbacks** — All animations run on the UI thread
- ✅ **Android + iOS parity** — No platform-specific code
- ✅ **Haptic feedback** — `expo-haptics` on Share button press (native only)

## Tech Stack

| Package | Version |
|---|---|
| Expo SDK | 54 |
| React Native | 0.81 |
| react-native-reanimated | 4.1.x |
| expo-haptics | 15.x |
| TypeScript | 5.9 |

## Project Structure

```
src/
├── constants/
│   └── theme.ts                 # Matiks color palette, spacing, typography
├── components/
│   ├── BackgroundParticles.tsx   # Ambient floating dots
│   ├── PlayerHeader.tsx         # VS display with avatars
│   ├── ScoreCounter.tsx         # Animated score tick-up with overshoot
│   ├── ComboStreakBadge.tsx      # Bounce-in badge + pulsing flame
│   ├── PerformanceStars.tsx     # Star rating pop-in
│   ├── StatCards.tsx            # Accuracy/Speed/Solved breakdown
│   ├── RankReveal.tsx           # Slide-up rank card
│   ├── XPProgress.tsx           # Level progress bar
│   ├── ShareButton.tsx          # Shimmer CTA + haptic feedback
│   └── ConfettiBurst.tsx        # Particle burst celebration
└── screens/
    └── ScoreRevealScreen.tsx    # Orchestrates the full reveal sequence
```

## Run Locally

```bash
npm install
npx expo start --tunnel
```

Scan the QR code with **Expo Go** on your device.
