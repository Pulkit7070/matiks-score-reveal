import React, { useEffect, useMemo } from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { COLORS } from "../constants/theme";

const PARTICLE_COUNT = 18;

interface DotConfig {
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
}

export default function BackgroundParticles() {
  const { width, height } = useWindowDimensions();

  const dots = useMemo<DotConfig[]>(
    () =>
      Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 2 + Math.random() * 4,
        opacity: 0.08 + Math.random() * 0.15,
        duration: 3000 + Math.random() * 4000,
        delay: Math.random() * 2000,
        driftX: (Math.random() - 0.5) * 40,
        driftY: (Math.random() - 0.5) * 50,
      })),
    [width, height]
  );

  return (
    <Animated.View style={styles.container} pointerEvents="none">
      {dots.map((dot, i) => (
        <FloatingDot key={i} config={dot} />
      ))}
    </Animated.View>
  );
}

function FloatingDot({ config }: { config: DotConfig }) {
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(config.opacity * 0.3);

  useEffect(() => {
    translateY.value = withDelay(
      config.delay,
      withRepeat(
        withTiming(config.driftY, {
          duration: config.duration,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
    translateX.value = withDelay(
      config.delay,
      withRepeat(
        withTiming(config.driftX, {
          duration: config.duration * 1.3,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
    opacity.value = withDelay(
      config.delay,
      withRepeat(
        withTiming(config.opacity, {
          duration: config.duration * 0.7,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    position: "absolute",
    left: config.x,
    top: config.y,
    width: config.size,
    height: config.size,
    borderRadius: config.size / 2,
    backgroundColor: COLORS.accent,
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return <Animated.View style={style} />;
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
});
