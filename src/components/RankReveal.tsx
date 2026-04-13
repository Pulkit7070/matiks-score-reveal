import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

interface RankRevealProps {
  rank: number;
  totalPlayers: number;
  visible: boolean;
  delayMs?: number;
}

export default function RankReveal({
  rank,
  totalPlayers,
  visible,
  delayMs = 200,
}: RankRevealProps) {
  const translateY = useSharedValue(80);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withDelay(
        delayMs,
        withTiming(0, {
          duration: 600,
          easing: Easing.out(Easing.back(1.3)),
        })
      );
      opacity.value = withDelay(
        delayMs,
        withTiming(1, {
          duration: 500,
          easing: Easing.out(Easing.ease),
        })
      );
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const percentile = Math.max(1, Math.round((rank / totalPlayers) * 100));
  const barWidth = `${Math.max(5, ((totalPlayers - rank) / totalPlayers) * 100)}%`;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={styles.card}>
        <Text style={styles.label}>YOUR RANK</Text>
        <View style={styles.rankRow}>
          <Text style={styles.hash}>#</Text>
          <Text style={styles.rankNumber}>{rank}</Text>
          <Text style={styles.totalPlayers}>
            {" "}of {totalPlayers.toLocaleString()}
          </Text>
        </View>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: barWidth as any }]} />
        </View>
        <Text style={styles.percentileText}>Top {percentile}%</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: SPACING.lg,
    width: "100%",
    paddingHorizontal: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: "center",
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.accentMuted,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    fontWeight: "700",
    letterSpacing: 4,
    marginBottom: SPACING.sm,
  },
  rankRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: SPACING.md,
  },
  hash: {
    fontSize: FONT_SIZE.xl,
    color: COLORS.accent,
    fontWeight: "700",
  },
  rankNumber: {
    fontSize: FONT_SIZE.xxl,
    color: COLORS.accent,
    fontWeight: "900",
  },
  totalPlayers: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textMuted,
    fontWeight: "500",
  },
  barTrack: {
    width: "100%",
    height: 5,
    backgroundColor: COLORS.surface,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: SPACING.sm,
  },
  barFill: {
    height: "100%",
    backgroundColor: COLORS.accent,
    borderRadius: 3,
  },
  percentileText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },
});
