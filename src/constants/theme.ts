export const COLORS = {
  // Matiks dark theme
  background: "#0D0D0D",
  surface: "#1A1A1A",
  surfaceLight: "#242424",
  surfaceCard: "#1E1E1E",

  // Matiks lime green accent
  accent: "#AEF359",
  accentDark: "#8BC34A",
  accentMuted: "rgba(174, 243, 89, 0.15)",

  // Score / gold
  gold: "#AEF359",
  goldGlow: "rgba(174, 243, 89, 0.3)",

  // Warm secondary
  orange: "#FF9F43",
  fire: "#FF6B6B",
  fireGlow: "#FF4757",

  // Text
  white: "#FFFFFF",
  textPrimary: "#F5F5F5",
  textSecondary: "#B0B0B0",
  textMuted: "#666666",

  // Combo badge
  comboBg: "rgba(255, 107, 107, 0.12)",
  comboBorder: "#FF6B6B",

  // Rank
  rankAccent: "#AEF359",

  // Share button
  shareBg: "#AEF359",
  shareText: "#0D0D0D",
  shimmer: "rgba(255, 255, 255, 0.35)",

  // Confetti
  confettiColors: [
    "#AEF359",
    "#8BC34A",
    "#FF9F43",
    "#FF6B6B",
    "#54A0FF",
    "#00D2D3",
    "#FF9FF3",
    "#FECA57",
  ],
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FONT_SIZE = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 48,
  hero: 72,
} as const;
