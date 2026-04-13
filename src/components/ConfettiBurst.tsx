import React, { useEffect, useMemo } from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { COLORS } from "../constants/theme";

const PARTICLE_COUNT = 55;
const GRAVITY = 0.1;
const DURATION_MS = 3000;

interface ParticleConfig {
  startX: number;
  startY: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  delay: number;
  shape: "rect" | "circle";
}

interface ConfettiBurstProps {
  trigger: boolean;
}

export default function ConfettiBurst({ trigger }: ConfettiBurstProps) {
  const { width, height } = useWindowDimensions();

  const configs = useMemo<ParticleConfig[]>(() => {
    if (!trigger) return [];
    return Array.from({ length: PARTICLE_COUNT }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 6 + Math.random() * 14;
      const size = 5 + Math.random() * 9;
      return {
        startX: width / 2 + (Math.random() - 0.5) * 100,
        startY: height * 0.2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 10,
        w: size,
        h: Math.random() > 0.5 ? size : size * 0.5,
        color:
          COLORS.confettiColors[
            Math.floor(Math.random() * COLORS.confettiColors.length)
          ],
        rotation: Math.random() * 360,
        delay: Math.random() * 200,
        shape: Math.random() > 0.4 ? "rect" : "circle",
      };
    });
  }, [trigger, width, height]);

  if (!trigger || configs.length === 0) return null;

  return (
    <Animated.View style={styles.container} pointerEvents="none">
      {configs.map((cfg, i) => (
        <ConfettiPiece key={i} config={cfg} />
      ))}
    </Animated.View>
  );
}

function ConfettiPiece({ config }: { config: ParticleConfig }) {
  const { startX, startY, vx, vy, w, h, color, rotation, delay, shape } =
    config;

  const progress = useSharedValue(0);
  const fadeOut = useSharedValue(1);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withTiming(1, {
        duration: DURATION_MS,
        easing: Easing.out(Easing.quad),
      })
    );
    fadeOut.value = withDelay(
      delay + DURATION_MS * 0.5,
      withTiming(0, {
        duration: DURATION_MS * 0.5,
        easing: Easing.in(Easing.ease),
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const t = progress.value * 110;
    const x = startX + vx * t * 0.35;
    const y = startY + vy * t * 0.35 + 0.5 * GRAVITY * t * t;
    const rot = rotation + progress.value * 900;

    return {
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: shape === "circle" ? w / 2 : 2,
      backgroundColor: color,
      opacity: fadeOut.value,
      transform: [{ rotate: `${rot}deg` }],
    };
  });

  return <Animated.View style={animatedStyle} />;
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
});
