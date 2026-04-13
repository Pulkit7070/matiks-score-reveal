import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

interface ComboStreakBadgeProps {
  streak: number;
  visible: boolean;
}

export default function ComboStreakBadge({
  streak,
  visible,
}: ComboStreakBadgeProps) {
  const badgeScale = useSharedValue(0);
  const badgeOpacity = useSharedValue(0);
  const flameScale = useSharedValue(1);
  const flameOpacity = useSharedValue(1);

  useEffect(() => {
    if (visible) {
      badgeOpacity.value = withTiming(1, { duration: 200 });
      badgeScale.value = withSequence(
        withSpring(1.15, { damping: 6, stiffness: 200, mass: 0.8 }),
        withSpring(1, { damping: 10, stiffness: 150 })
      );

      flameScale.value = withDelay(
        800,
        withRepeat(
          withSequence(
            withTiming(1.08, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
            withTiming(0.96, { duration: 1200, easing: Easing.inOut(Easing.ease) })
          ),
          -1,
          true
        )
      );

      flameOpacity.value = withDelay(
        800,
        withRepeat(
          withSequence(
            withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
            withTiming(0.75, { duration: 1200, easing: Easing.inOut(Easing.ease) })
          ),
          -1,
          true
        )
      );
    }
  }, [visible]);

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
    opacity: badgeOpacity.value,
  }));

  const flameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: flameScale.value }],
    opacity: flameOpacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, badgeStyle]}>
      <View style={styles.badge}>
        <Animated.Text style={[styles.flame, flameStyle]}>🔥</Animated.Text>
        <View>
          <Text style={styles.text}>
            <Text style={styles.streakNumber}>{streak}</Text> Combo Streak!
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.comboBg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md - 2,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: COLORS.comboBorder + "60",
    gap: SPACING.sm,
  },
  flame: {
    fontSize: 26,
  },
  text: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    fontWeight: "600",
  },
  streakNumber: {
    fontSize: FONT_SIZE.xl,
    fontWeight: "900",
    color: COLORS.fire,
  },
});
