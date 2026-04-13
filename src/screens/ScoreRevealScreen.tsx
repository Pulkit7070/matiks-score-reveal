import React, { useState, useCallback } from "react";
import { StyleSheet, ScrollView, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Animated, { FadeIn } from "react-native-reanimated";
import BackgroundParticles from "../components/BackgroundParticles";
import PlayerHeader from "../components/PlayerHeader";
import ScoreCounter from "../components/ScoreCounter";
import ComboStreakBadge from "../components/ComboStreakBadge";
import PerformanceStars from "../components/PerformanceStars";
import StatCards from "../components/StatCards";
import RankReveal from "../components/RankReveal";
import XPProgress from "../components/XPProgress";
import ShareButton from "../components/ShareButton";
import ConfettiBurst from "../components/ConfettiBurst";
import { COLORS, SPACING } from "../constants/theme";

// Game result data
const GAME_DATA = {
  playerName: "You",
  opponentName: "MathWiz42",
  playerScore: 2840,
  opponentScore: 2150,
  comboStreak: 7,
  rank: 3,
  totalPlayers: 1200,
  stars: 5,
  accuracy: "94%",
  avgSpeed: "2.1s",
  solved: "15/16",
  currentXP: 680,
  xpGained: 285,
  xpToNextLevel: 1000,
  currentLevel: 12,
};

export default function ScoreRevealScreen() {
  const [showCombo, setShowCombo] = useState(false);
  const [showStars, setShowStars] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showRank, setShowRank] = useState(false);
  const [showXP, setShowXP] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleScoreComplete = useCallback(() => {
    // Choreographed reveal sequence
    setShowConfetti(true);
    setShowCombo(true);

    setTimeout(() => setShowStars(true), 300);
    setTimeout(() => setShowStats(true), 600);
    setTimeout(() => setShowRank(true), 900);
    setTimeout(() => setShowXP(true), 1300);
    setTimeout(() => setShowShare(true), 1600);
  }, []);

  const stats = [
    { label: "Accuracy", value: GAME_DATA.accuracy, color: COLORS.accent },
    { label: "Avg Speed", value: GAME_DATA.avgSpeed, color: COLORS.orange },
    { label: "Solved", value: GAME_DATA.solved, color: COLORS.accent },
  ];

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <BackgroundParticles />
      <ConfettiBurst trigger={showConfetti} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Victory badge */}
        <Animated.View entering={FadeIn.duration(400)} style={styles.victoryBadge}>
          <Animated.Text style={styles.victoryText}>VICTORY</Animated.Text>
        </Animated.View>

        {/* Player VS header */}
        <PlayerHeader
          playerName={GAME_DATA.playerName}
          opponentName={GAME_DATA.opponentName}
        />

        {/* Score counter */}
        <ScoreCounter
          targetScore={GAME_DATA.playerScore}
          duration={2200}
          onComplete={handleScoreComplete}
        />

        {/* Combo streak */}
        <ComboStreakBadge streak={GAME_DATA.comboStreak} visible={showCombo} />

        {/* Performance stars */}
        <PerformanceStars stars={GAME_DATA.stars} visible={showStars} />

        {/* Stat breakdown cards */}
        <StatCards stats={stats} visible={showStats} />

        {/* Rank reveal */}
        <RankReveal
          rank={GAME_DATA.rank}
          totalPlayers={GAME_DATA.totalPlayers}
          visible={showRank}
          delayMs={200}
        />

        {/* XP progress */}
        <XPProgress
          currentXP={GAME_DATA.currentXP}
          xpGained={GAME_DATA.xpGained}
          xpToNextLevel={GAME_DATA.xpToNextLevel}
          currentLevel={GAME_DATA.currentLevel}
          visible={showXP}
        />

        {/* Share button */}
        <ShareButton visible={showShare} />

        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    alignItems: "center",
    paddingTop: 52,
    paddingBottom: 40,
  },
  victoryBadge: {
    backgroundColor: COLORS.accentMuted,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs + 2,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.accent + "30",
    marginBottom: SPACING.lg,
  },
  victoryText: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: "800",
    letterSpacing: 5,
  },
  bottomPad: {
    height: 20,
  },
});
