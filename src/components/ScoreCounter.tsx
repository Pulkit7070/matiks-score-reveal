import React, { useEffect } from "react";
import { StyleSheet, TextInput } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  withSequence,
  Easing,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

interface ScoreCounterProps {
  targetScore: number;
  duration?: number;
  onComplete?: () => void;
}

export default function ScoreCounter({
  targetScore,
  duration = 2200,
  onComplete,
}: ScoreCounterProps) {
  const score = useSharedValue(0);
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    scale.value = withSpring(1, { damping: 12, stiffness: 90, mass: 0.8 });

    const overshootTarget = Math.round(targetScore * 1.06);
    score.value = withSequence(
      withTiming(overshootTarget, {
        duration: duration * 0.82,
        easing: Easing.out(Easing.cubic),
      }),
      withTiming(targetScore, {
        duration: duration * 0.18,
        easing: Easing.inOut(Easing.cubic),
      })
    );

    if (onComplete) {
      const timeout = setTimeout(onComplete, duration + 50);
      return () => clearTimeout(timeout);
    }
  }, [targetScore, duration]);

  const animatedProps = useAnimatedProps(() => ({
    text: String(Math.round(score.value)),
    defaultValue: "0",
  }));

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Animated.Text style={styles.label}>YOUR SCORE</Animated.Text>
      <AnimatedTextInput
        underlineColorAndroid="transparent"
        editable={false}
        style={styles.score}
        animatedProps={animatedProps}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    fontWeight: "700",
    letterSpacing: 4,
    marginBottom: SPACING.xs,
  },
  score: {
    fontSize: FONT_SIZE.hero,
    fontWeight: "900",
    color: COLORS.accent,
    textAlign: "center",
    padding: 0,
    minWidth: 220,
  },
});
