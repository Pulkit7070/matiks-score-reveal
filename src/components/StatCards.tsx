import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  withSpring,
  Easing,
} from "react-native-reanimated";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

interface Stat {
  label: string;
  value: string;
  color: string;
}

interface StatCardsProps {
  stats: Stat[];
  visible: boolean;
}

export default function StatCards({ stats, visible }: StatCardsProps) {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      {stats.map((stat, i) => (
        <StatCard key={stat.label} stat={stat} index={i} />
      ))}
    </View>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const translateY = useSharedValue(40);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.85);

  useEffect(() => {
    const delay = index * 150;
    opacity.value = withDelay(
      delay,
      withTiming(1, { duration: 400, easing: Easing.out(Easing.ease) })
    );
    translateY.value = withDelay(
      delay,
      withSpring(0, { damping: 12, stiffness: 100 })
    );
    scale.value = withDelay(
      delay,
      withSpring(1, { damping: 10, stiffness: 120 })
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.card, style]}>
      <Text style={[styles.value, { color: stat.color }]}>{stat.value}</Text>
      <Text style={styles.label}>{stat.label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
    width: "100%",
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.surfaceCard,
    borderRadius: 14,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
  },
  value: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "900",
    marginBottom: 2,
  },
  label: {
    fontSize: FONT_SIZE.xs - 1,
    color: COLORS.textMuted,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});
