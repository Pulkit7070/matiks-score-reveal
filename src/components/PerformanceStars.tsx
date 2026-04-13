import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withSequence,
} from "react-native-reanimated";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

interface PerformanceStarsProps {
  stars: number; // 1-5
  visible: boolean;
}

export default function PerformanceStars({
  stars,
  visible,
}: PerformanceStarsProps) {
  if (!visible) return null;

  return (
    <Animated.View style={styles.container}>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} index={i} filled={i <= stars} />
        ))}
      </View>
      <Text style={styles.label}>
        {stars === 5
          ? "PERFECT!"
          : stars >= 4
          ? "EXCELLENT!"
          : stars >= 3
          ? "GREAT!"
          : "GOOD"}
      </Text>
    </Animated.View>
  );
}

function Star({ index, filled }: { index: number; filled: boolean }) {
  const scale = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    const delay = index * 120;
    scale.value = withDelay(
      delay,
      withSequence(
        withSpring(1.4, { damping: 4, stiffness: 250 }),
        withSpring(1, { damping: 8, stiffness: 150 })
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.starWrapper, style]}>
      <Text style={[styles.star, !filled && styles.starEmpty]}>
        {filled ? "★" : "☆"}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  starsRow: {
    flexDirection: "row",
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  starWrapper: {},
  star: {
    fontSize: 32,
    color: COLORS.gold,
  },
  starEmpty: {
    color: COLORS.textMuted + "40",
  },
  label: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.accent,
    fontWeight: "800",
    letterSpacing: 3,
  },
});
