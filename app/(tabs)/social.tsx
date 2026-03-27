import FIUBadge from "@/components/FIUBadge";
import ProgressTrackBar from "@/components/ProgressTrackBar";
import XPBar from "@/components/XPBar";
import { THEME } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const LEADERBOARD = [
  { id: "1", name: "You", xpWeek: 120, isYou: true },
  { id: "2", name: "Alex", xpWeek: 95, isYou: false },
  { id: "3", name: "Sam", xpWeek: 80, isYou: false },
  { id: "4", name: "Jordan", xpWeek: 64, isYou: false },
];

const FRIENDS = [
  { id: "a", name: "Alex", level: 4, streak: 3 },
  { id: "b", name: "Sam", level: 2, streak: 5 },
  { id: "c", name: "Jordan", level: 5, streak: 1 },
];

export default function SocialScreen() {
  const { level, xp, streak, xpIntoLevel, xpToNextLevel } = useGame();
  const maxWeek = Math.max(...LEADERBOARD.map((r) => r.xpWeek), 1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>FIU Social</Text>
      <FIUBadge />
      <Text style={styles.subtitle}>Leaderboard + friends (MVP mock data)</Text>

      <XPBar level={level} xpIntoLevel={xpIntoLevel} xpToNextLevel={xpToNextLevel} />
      <View style={styles.rowStat}>
        <Ionicons name="flash" size={18} color={THEME.heat} />
        <Text style={styles.rowStatText}>
          Total XP: {xp} · Streak: {streak} days
        </Text>
      </View>

      <Text style={styles.section}>Weekly leaderboard</Text>
      {LEADERBOARD.map((row, index) => (
        <View key={row.id} style={[styles.lbRow, row.isYou && styles.lbYou]}>
          <Text style={styles.lbRank}>#{index + 1}</Text>
          <View style={styles.lbMid}>
            <Text style={styles.lbName}>{row.name}</Text>
            <ProgressTrackBar progress={row.xpWeek / maxWeek} color={THEME.matrix} />
          </View>
          <Text style={styles.lbXp}>{row.xpWeek} XP</Text>
        </View>
      ))}

      <Text style={styles.section}>Friends</Text>
      {FRIENDS.map((f) => (
        <View key={f.id} style={styles.friendRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{f.name[0]}</Text>
          </View>
          <View style={styles.friendInfo}>
            <Text style={styles.friendName}>{f.name}</Text>
            <Text style={styles.friendMeta}>
              Level {f.level} · {f.streak} day streak
            </Text>
          </View>
          <Ionicons name="chatbubble-ellipses-outline" size={22} color={THEME.core} />
        </View>
      ))}

      <Text style={styles.footer}>
        Tip: add real friends when you wire up a backend — for now, tap Home to keep earning XP.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: THEME.screen,
    gap: 12,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: THEME.matrix,
  },
  subtitle: {
    color: THEME.textSecondary,
    fontSize: 14,
    marginTop: -6,
  },
  rowStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: THEME.surface,
    padding: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.heat,
  },
  rowStatText: {
    fontWeight: "700",
    color: THEME.text,
    flex: 1,
  },
  section: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: "900",
    color: THEME.core,
  },
  lbRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: THEME.surface,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.border,
  },
  lbYou: {
    borderColor: THEME.matrix,
    backgroundColor: THEME.matrixMuted,
  },
  lbRank: {
    fontWeight: "900",
    color: THEME.silver,
    width: 36,
  },
  lbMid: {
    flex: 1,
    gap: 6,
  },
  lbName: {
    fontWeight: "800",
    color: THEME.text,
  },
  lbXp: {
    fontWeight: "800",
    color: THEME.matrix,
  },
  friendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: THEME.surface,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.border,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: THEME.screenAlt,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: THEME.matrix,
  },
  avatarText: {
    fontWeight: "900",
    color: THEME.matrix,
    fontSize: 18,
  },
  friendInfo: {
    flex: 1,
    gap: 2,
  },
  friendName: {
    fontWeight: "800",
    color: THEME.text,
  },
  friendMeta: {
    color: THEME.textSecondary,
    fontWeight: "600",
    fontSize: 13,
  },
  footer: {
    color: THEME.textMuted,
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
  },
});
