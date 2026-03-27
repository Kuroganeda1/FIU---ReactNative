import FIUBadge from "@/components/FIUBadge";
import ProgressTrackBar from "@/components/ProgressTrackBar";
import XPBar from "@/components/XPBar";
import { THEME } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { concepts, getConceptProgress } from "@/data/curriculum";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { completedLessonIds, lives, streak, level, xpIntoLevel, xpToNextLevel } = useGame();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>Welcome to FIU — hero mode</Text>
      <FIUBadge />

      <View style={styles.statRow}>
        <View style={styles.badge}>
          <Ionicons name="flame" color={THEME.heat} size={18} />
          <Text style={styles.badgeText}>{streak} day streak</Text>
        </View>
        <View style={styles.badge}>
          <Ionicons name="heart" color={THEME.danger} size={18} />
          <Text style={styles.badgeText}>{lives} lives</Text>
        </View>
      </View>

      <XPBar xpIntoLevel={xpIntoLevel} xpToNextLevel={xpToNextLevel} level={level} />

      <Text style={styles.title}>Pick a focus</Text>
      <Text style={styles.subtitle}>Three big ideas. Topics inside. Lessons stay fast.</Text>

      {concepts.map((concept) => {
        const { completed, total, ratio } = getConceptProgress(concept.id, completedLessonIds);
        return (
          <Pressable
            key={concept.id}
            style={styles.conceptCard}
            onPress={() => router.push(`/concept/${concept.id}`)}
          >
            <View style={styles.conceptTop}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name={
                    concept.id === "finance-yourself"
                      ? "person"
                      : concept.id === "budgeting"
                        ? "wallet"
                        : "trending-up"
                  }
                  size={24}
                  color="#166534"
                />
              </View>
              <Ionicons name="chevron-forward" size={22} color={THEME.silver} />
            </View>
            <Text style={styles.conceptTitle}>{concept.title}</Text>
            <Text style={styles.conceptDesc}>{concept.description}</Text>
            <Text style={styles.progressLabel}>
              Progress {completed}/{total} lessons
            </Text>
            <ProgressTrackBar progress={ratio} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: THEME.screen,
    gap: 14,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "800",
    color: THEME.matrix,
  },
  statRow: {
    flexDirection: "row",
    gap: 12,
  },
  badge: {
    backgroundColor: THEME.surface,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: THEME.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  badgeText: {
    fontWeight: "700",
    color: THEME.text,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: THEME.text,
  },
  subtitle: {
    color: THEME.textSecondary,
    fontSize: 15,
    marginTop: -8,
  },
  conceptCard: {
    backgroundColor: THEME.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: THEME.borderGlow,
    gap: 8,
  },
  conceptTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.screenAlt,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: THEME.matrix,
  },
  conceptTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: THEME.text,
  },
  conceptDesc: {
    color: THEME.textSecondary,
    fontWeight: "600",
    lineHeight: 20,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.core,
    marginTop: 4,
  },
});
