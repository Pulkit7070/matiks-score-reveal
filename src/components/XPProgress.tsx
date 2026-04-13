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

interface XPProgressProps {
  currentXP: number;
  xpGained: number;
  xpToNextLevel: number;
  currentLevel: number;
  visible: boolean;
}

export default function XPProgress({
  currentXP,
  xpGained,
  xpToNextLevel,
  currentLevel,
  visible,
}: XPProgressProps) {
  const barWidth = useSharedValue(0);
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);
  const xpBadgeScale = useSharedValue(0);

  const startPercent = (currentXP / xpToNextLevel) * 100;
  const endPercent = ((currentXP + xpGained) / xpToNextLevel) * 100;

  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, { duration: 400 });
      translateY.value = withSpring(0, { damping: 14, stiffness: 100 });

      // Animate bar from current XP to new XP
      barWidth.value = withDelay(
        200,
        withTiming(startPercent, { duration: 0 })
      );
      barWidth.value = withDelay(
        300,
        withTiming(Math.min(endPercent, 100), {
          duration: 1200,
          easing: Easing.out(Easing.cubic),
        })
      );

      // Pop in the XP gained badge
      xpBadgeScale.value = withDelay(
        800,
        withSpring(1, { damping: 8, stiffness: 200 })
      );
    }
  }, [visible]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: `${barWidth.value}%` as any,
  }));

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: xpBadgeScale.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <View style={styles.header}>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>LVL {currentLevel}</Text>
        </View>
        <Animated.View style={[styles.xpBadge, badgeStyle]}>
          <Text style={styles.xpGainedText}>+{xpGained} XP</Text>
        </Animated.View>
        <Text style={styles.levelText}>LVL {currentLevel + 1}</Text>
      </View>
      <View style={styles.barTrack}>
        <Animated.View style={[styles.barFill, fillStyle]} />
      </View>
      <Text style={styles.xpText}>
        {currentXP + xpGained}/{xpToNextLevel} XP
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  levelBadge: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
    borderRadius: 8,
  },
  levelText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    fontWeight: "700",
  },
  xpBadge: {
    backgroundColor: COLORS.accentMuted,
    paddingHorizontal: SPACING.md,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.accent + "40",
  },
  xpGainedText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.accent,
    fontWeight: "800",
  },
  barTrack: {
    width: "100%",
    height: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: SPACING.xs,
  },
  barFill: {
    height: "100%",
    backgroundColor: COLORS.accent,
    borderRadius: 4,
  },
  xpText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    fontWeight: "500",
    textAlign: "center",
  },
});
