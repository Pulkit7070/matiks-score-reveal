import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

interface PlayerHeaderProps {
  playerName: string;
  opponentName: string;
}

export default function PlayerHeader({
  playerName,
  opponentName,
}: PlayerHeaderProps) {
  const leftSlide = useSharedValue(-60);
  const rightSlide = useSharedValue(60);
  const vsScale = useSharedValue(0);
  const vsOpacity = useSharedValue(0);
  const containerOpacity = useSharedValue(0);

  useEffect(() => {
    containerOpacity.value = withTiming(1, { duration: 300 });

    leftSlide.value = withDelay(
      200,
      withSpring(0, { damping: 14, stiffness: 100 })
    );
    rightSlide.value = withDelay(
      200,
      withSpring(0, { damping: 14, stiffness: 100 })
    );

    vsOpacity.value = withDelay(400, withTiming(1, { duration: 300 }));
    vsScale.value = withDelay(
      400,
      withSequence(
        withSpring(1.3, { damping: 6, stiffness: 200 }),
        withSpring(1, { damping: 10, stiffness: 150 })
      )
    );
  }, []);

  const leftStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: leftSlide.value }],
  }));

  const rightStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: rightSlide.value }],
  }));

  const vsStyle = useAnimatedStyle(() => ({
    transform: [{ scale: vsScale.value }],
    opacity: vsOpacity.value,
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {/* Player */}
      <Animated.View style={[styles.playerCard, styles.winner, leftStyle]}>
        <View style={[styles.avatar, styles.avatarWinner]}>
          <Text style={styles.avatarText}>
            {playerName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.playerName}>{playerName}</Text>
        <View style={styles.winBadge}>
          <Text style={styles.winText}>WIN</Text>
        </View>
      </Animated.View>

      {/* VS */}
      <Animated.View style={[styles.vsContainer, vsStyle]}>
        <Text style={styles.vsText}>⚡</Text>
      </Animated.View>

      {/* Opponent */}
      <Animated.View style={[styles.playerCard, rightStyle]}>
        <View style={[styles.avatar, styles.avatarOpponent]}>
          <Text style={styles.avatarText}>
            {opponentName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.playerNameMuted}>{opponentName}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.xl,
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  playerCard: {
    alignItems: "center",
    flex: 1,
  },
  winner: {},
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.xs,
  },
  avatarWinner: {
    backgroundColor: COLORS.accentMuted,
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  avatarOpponent: {
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1.5,
    borderColor: COLORS.textMuted + "40",
  },
  avatarText: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  playerName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  playerNameMuted: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  winBadge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 2,
    borderRadius: 8,
  },
  winText: {
    fontSize: FONT_SIZE.xs - 1,
    fontWeight: "900",
    color: COLORS.background,
    letterSpacing: 1,
  },
  vsContainer: {
    marginHorizontal: SPACING.xs,
  },
  vsText: {
    fontSize: 24,
  },
});
