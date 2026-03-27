import { THEME } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  completed: boolean;
  locked: boolean;
  onPress: () => void;
};

export default function LessonNodeCard({ title, completed, locked, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={locked}
      style={[
        styles.card,
        completed && styles.completedCard,
        locked && styles.lockedCard,
      ]}
    >
      <View style={styles.left}>
        <Ionicons
          name={locked ? "lock-closed" : completed ? "checkmark-circle" : "play-circle"}
          size={26}
          color={
            locked ? THEME.textMuted : completed ? THEME.matrix : THEME.core
          }
        />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, locked && styles.lockedText]}>{title}</Text>
        <Text style={styles.subTitle}>
          {locked ? "Complete previous lesson" : completed ? "Completed" : "Start now"}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    backgroundColor: THEME.surface,
    borderWidth: 2,
    borderColor: THEME.border,
    marginBottom: 14,
    shadowColor: THEME.matrix,
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
  completedCard: {
    borderColor: THEME.matrix,
    backgroundColor: THEME.matrixMuted,
  },
  lockedCard: {
    borderColor: THEME.surface2,
    backgroundColor: THEME.screenAlt,
    opacity: 0.85,
  },
  left: {
    marginRight: 12,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: THEME.text,
  },
  lockedText: {
    color: THEME.textMuted,
  },
  subTitle: {
    color: THEME.textSecondary,
    fontWeight: "600",
  },
});
