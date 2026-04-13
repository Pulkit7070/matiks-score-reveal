import React, { useEffect } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSpring,
  withSequence,
  Easing,
  interpolate,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";

interface ShareButtonProps {
  visible: boolean;
}

export default function ShareButton({ visible }: ShareButtonProps) {
  const shimmerPosition = useSharedValue(-1);
  const pressScale = useSharedValue(1);
  const buttonOpacity = useSharedValue(0);
  const buttonTranslateY = useSharedValue(30);

  useEffect(() => {
    if (visible) {
      buttonOpacity.value = withTiming(1, { duration: 400 });
      buttonTranslateY.value = withSpring(0, { damping: 14, stiffness: 100 });

      shimmerPosition.value = withRepeat(
        withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.ease) }),
        -1,
        false
      );
    }
  }, [visible]);

  const handlePressIn = () => {
    pressScale.value = withTiming(0.93, {
      duration: 80,
      easing: Easing.inOut(Easing.ease),
    });
  };

  const handlePressOut = () => {
    pressScale.value = withSequence(
      withSpring(1.06, { damping: 4, stiffness: 300 }),
      withSpring(1, { damping: 10, stiffness: 200 })
    );
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: pressScale.value },
      { translateY: buttonTranslateY.value },
    ],
    opacity: buttonOpacity.value,
  }));

  const shimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(shimmerPosition.value, [-1, 1], [-200, 400]);
    return {
      transform: [{ translateX }, { rotate: "25deg" }],
    };
  });

  if (!visible) return null;

  return (
    <Animated.View style={[styles.wrapper, buttonStyle]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.button}
      >
        <View style={styles.inner}>
          <Text style={styles.text}>Share Result</Text>
          <Text style={styles.icon}>↗</Text>
        </View>
        <Animated.View style={[styles.shimmer, shimmerStyle]} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingHorizontal: SPACING.xl,
    marginTop: SPACING.sm,
  },
  button: {
    backgroundColor: COLORS.shareBg,
    borderRadius: 14,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    overflow: "hidden",
    position: "relative",
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
  },
  text: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "800",
    color: COLORS.shareText,
    textAlign: "center",
  },
  icon: {
    fontSize: FONT_SIZE.lg,
    color: COLORS.shareText,
    fontWeight: "800",
  },
  shimmer: {
    position: "absolute",
    top: -30,
    bottom: -30,
    width: 50,
    backgroundColor: COLORS.shimmer,
  },
});
