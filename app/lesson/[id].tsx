import ProgressTrackBar from "@/components/ProgressTrackBar";
import { THEME } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { findLessonById } from "@/data/curriculum";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { lives, loseLife, awardLessonWin } = useGame();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [blankAnswer, setBlankAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");

  const lesson = useMemo(() => (id ? findLessonById(id) : undefined), [id]);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Lesson not found</Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryButtonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const question = lesson.question;
  const isFillBlank = question.type === "fill-blank";
  const currentAnswer = isFillBlank ? blankAnswer.trim().toLowerCase() : selectedOption;
  const isCorrect = currentAnswer === question.answer.toLowerCase();

  const handleCheck = () => {
    if (!currentAnswer) return;
    if (isCorrect) {
      setStatus("correct");
      awardLessonWin(lesson.id, lesson.xpReward);
      return;
    }
    setStatus("wrong");
    loseLife();
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="close" size={28} color={THEME.text} />
        </Pressable>
        <View style={styles.lifeBadge}>
          <Ionicons name="heart" color={THEME.danger} size={18} />
          <Text style={styles.lifeText}>{lives}</Text>
        </View>
      </View>

      <ProgressTrackBar progress={status === "correct" ? 1 : 0.66} />
      {lesson.isMission && (
        <View style={styles.missionRow}>
          <Text style={styles.missionLabel}>Open mission</Text>
        </View>
      )}
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.label}>Concept</Text>
      <Text style={styles.cardText}>{lesson.concept}</Text>
      <Text style={styles.label}>Real life example</Text>
      <Text style={styles.cardText}>{lesson.example}</Text>

      <View style={styles.questionCard}>
        <Text style={styles.questionPrompt}>{question.prompt}</Text>
        {question.type === "fill-blank" ? (
          <TextInput
            style={styles.input}
            placeholder={question.placeholder}
            value={blankAnswer}
            onChangeText={setBlankAnswer}
            autoCapitalize="none"
          />
        ) : (
          question.options.map((option: string) => (
            <Pressable
              key={option}
              style={[
                styles.optionButton,
                selectedOption === option && styles.selectedOption,
              ]}
              onPress={() => setSelectedOption(option)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </Pressable>
          ))
        )}
      </View>

      {status === "correct" && (
        <View style={[styles.feedbackCard, styles.correct]}>
          <Text style={styles.feedbackTitle}>Nice! +{lesson.xpReward} XP</Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.replace("/(tabs)/index")}
          >
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}

      {status === "wrong" && (
        <View style={[styles.feedbackCard, styles.wrong]}>
          <Text style={styles.feedbackTitle}>Oops! You lost a life. Try again.</Text>
          <Text style={styles.feedbackSub}>Correct answer: {question.answer}</Text>
        </View>
      )}

      {status !== "correct" && (
        <Pressable
          style={[
            styles.primaryButton,
            (!currentAnswer || lives <= 0) && styles.disabledButton,
          ]}
          disabled={!currentAnswer || lives <= 0}
          onPress={handleCheck}
        >
          <Text style={styles.primaryButtonText}>{lives <= 0 ? "No lives left" : "Check"}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.screenAlt,
    padding: 20,
    gap: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lifeBadge: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    backgroundColor: THEME.surface,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 2,
    borderColor: THEME.danger,
  },
  lifeText: {
    fontWeight: "800",
    color: THEME.danger,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: THEME.text,
  },
  label: {
    color: THEME.core,
    fontWeight: "800",
    fontSize: 12,
    textTransform: "uppercase",
  },
  cardText: {
    backgroundColor: THEME.surface,
    borderRadius: 14,
    padding: 14,
    color: THEME.text,
    fontWeight: "600",
    lineHeight: 22,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  questionCard: {
    backgroundColor: THEME.surface,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 2,
    borderColor: THEME.matrix,
  },
  questionPrompt: {
    color: THEME.text,
    fontSize: 17,
    fontWeight: "800",
  },
  optionButton: {
    borderWidth: 2,
    borderColor: THEME.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: THEME.screen,
  },
  selectedOption: {
    borderColor: THEME.core,
    backgroundColor: "rgba(0, 229, 255, 0.12)",
  },
  optionText: {
    color: THEME.text,
    fontWeight: "700",
  },
  input: {
    borderWidth: 2,
    borderColor: THEME.matrix,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontWeight: "700",
    color: THEME.text,
    backgroundColor: THEME.screen,
  },
  feedbackCard: {
    borderRadius: 14,
    padding: 14,
    gap: 8,
    borderWidth: 2,
  },
  correct: {
    backgroundColor: THEME.matrixMuted,
    borderColor: THEME.matrix,
  },
  wrong: {
    backgroundColor: "rgba(255, 61, 87, 0.15)",
    borderColor: THEME.danger,
  },
  feedbackTitle: {
    fontWeight: "900",
    fontSize: 17,
    color: THEME.text,
  },
  feedbackSub: {
    fontWeight: "700",
    color: THEME.danger,
  },
  primaryButton: {
    marginTop: "auto",
    backgroundColor: THEME.matrix,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: THEME.successGlow,
  },
  disabledButton: {
    backgroundColor: THEME.surface2,
    borderColor: THEME.textMuted,
  },
  primaryButtonText: {
    color: THEME.screen,
    fontWeight: "900",
    fontSize: 16,
  },
  missionRow: {
    alignSelf: "flex-start",
    backgroundColor: THEME.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: THEME.heat,
  },
  missionLabel: {
    color: THEME.heat,
    fontWeight: "900",
    fontSize: 12,
  },
});
