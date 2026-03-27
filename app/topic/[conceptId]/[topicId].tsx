import LessonNodeCard from "@/components/LessonNodeCard";
import { THEME } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import {
  getConceptById,
  isLessonUnlocked,
} from "@/data/curriculum";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";

export default function TopicLessonsScreen() {
  const { conceptId, topicId } = useLocalSearchParams<{ conceptId: string; topicId: string }>();
  const router = useRouter();
  const { completedLessonIds } = useGame();

  const concept = conceptId ? getConceptById(conceptId) : undefined;
  const topic = concept?.topics.find((t) => t.id === topicId);

  if (!concept || !topic) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Topic not found</Text>
        <Pressable style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable style={styles.backRow} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={THEME.matrix} />
        <Text style={styles.backText}>{concept.title}</Text>
      </Pressable>

      <Text style={styles.title}>{topic.title}</Text>
      <Text style={styles.sub}>{topic.subtitle}</Text>

      <View style={styles.list}>
        {topic.lessons.map((lesson) => {
          const completed = completedLessonIds.includes(lesson.id);
          const locked = !isLessonUnlocked(lesson.id, completedLessonIds);

          return (
            <View key={lesson.id}>
              {lesson.isMission && !locked && (
                <View style={styles.missionBanner}>
                  <Ionicons name="flag" size={16} color={THEME.heat} />
                  <Text style={styles.missionText}>Open mission · +{lesson.xpReward} XP</Text>
                </View>
              )}
              <LessonNodeCard
                title={lesson.title}
                completed={completed}
                locked={locked}
                onPress={() => router.push(`/lesson/${lesson.id}`)}
              />
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: THEME.screenAlt,
    gap: 10,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: THEME.screenAlt,
    gap: 16,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backText: {
    fontWeight: "800",
    color: THEME.matrix,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: THEME.text,
  },
  sub: {
    color: THEME.textSecondary,
    fontWeight: "600",
    marginBottom: 8,
  },
  list: {
    gap: 4,
  },
  missionBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: THEME.surface,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 6,
    borderWidth: 2,
    borderColor: THEME.heat,
  },
  missionText: {
    color: THEME.heat,
    fontWeight: "800",
    fontSize: 13,
  },
  btn: {
    backgroundColor: THEME.core,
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
