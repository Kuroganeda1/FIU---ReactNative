import ProgressTrackBar from "@/components/ProgressTrackBar";
import { THEME } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import {
  getConceptById,
  getConceptProgress,
  isTopicUnlocked,
} from "@/data/curriculum";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ConceptDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { completedLessonIds } = useGame();

  const concept = id ? getConceptById(id) : undefined;

  if (!concept) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Concept not found</Text>
        <Pressable style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const { completed, total, ratio } = getConceptProgress(concept.id, completedLessonIds);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable style={styles.backRow} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={THEME.matrix} />
        <Text style={styles.backText}>Home</Text>
      </Pressable>

      <Text style={styles.title}>{concept.title}</Text>
      <Text style={styles.desc}>{concept.description}</Text>

      <Text style={styles.progressHead}>
        {completed}/{total} lessons · {Math.round(ratio * 100)}%
      </Text>
      <ProgressTrackBar progress={ratio} />

      <Text style={styles.section}>Topics</Text>
      {concept.topics.map((topic, topicIndex) => {
        const topicOpen = isTopicUnlocked(concept.id, topicIndex, completedLessonIds);
        const topicDone = topic.lessons.every((l) => completedLessonIds.includes(l.id));
        const topicProgress =
          topic.lessons.filter((l) => completedLessonIds.includes(l.id)).length /
          topic.lessons.length;

        return (
          <Pressable
            key={topic.id}
            style={[styles.topicCard, !topicOpen && styles.topicLocked]}
            disabled={!topicOpen}
            onPress={() => router.push(`/topic/${concept.id}/${topic.id}`)}
          >
            <View style={styles.topicRow}>
              <Ionicons
                name={topicOpen ? (topicDone ? "checkmark-circle" : "book") : "lock-closed"}
                size={24}
                color={
                  topicOpen
                    ? topicDone
                      ? THEME.matrix
                      : THEME.core
                    : THEME.textMuted
                }
              />
              <View style={styles.topicBody}>
                <Text style={[styles.topicTitle, !topicOpen && styles.muted]}>
                  {topic.title}
                </Text>
                <Text style={styles.topicSub}>{topic.subtitle}</Text>
                {topicOpen && (
                  <>
                    <ProgressTrackBar progress={topicProgress} color={THEME.core} />
                  </>
                )}
                {!topicOpen && (
                  <Text style={styles.lockHint}>Complete the previous topic to unlock.</Text>
                )}
              </View>
              {topicOpen && <Ionicons name="chevron-forward" size={20} color={THEME.silver} />}
            </View>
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
    gap: 12,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: THEME.screen,
    gap: 16,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  backText: {
    fontWeight: "800",
    color: THEME.matrix,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: THEME.text,
  },
  desc: {
    color: THEME.textSecondary,
    fontWeight: "600",
    lineHeight: 22,
  },
  progressHead: {
    fontWeight: "800",
    color: THEME.core,
  },
  section: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "900",
    color: THEME.matrix,
  },
  topicCard: {
    backgroundColor: THEME.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 2,
    borderColor: THEME.borderGlow,
  },
  topicLocked: {
    borderColor: THEME.surface2,
    backgroundColor: THEME.screenAlt,
  },
  topicRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  topicBody: {
    flex: 1,
    gap: 6,
  },
  topicTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: THEME.text,
  },
  topicSub: {
    color: THEME.textSecondary,
    fontWeight: "600",
    fontSize: 14,
  },
  muted: {
    color: THEME.textMuted,
  },
  lockHint: {
    fontSize: 13,
    color: THEME.textMuted,
    fontWeight: "600",
  },
  btn: {
    backgroundColor: THEME.matrixDark,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: THEME.matrix,
  },
  btnText: {
    color: THEME.screen,
    fontWeight: "900",
  },
});
