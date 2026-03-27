import FIUBadge from "@/components/FIUBadge";
import { THEME } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type FeedItem = { id: string; title: string; body: string; tag: string };

const FOR_YOU: FeedItem[] = [
  {
    id: "1",
    title: "Tip: Name your money goals",
    body: "Rename savings buckets — “Rent cushion” beats “Account 2.” You’ll spend less by accident.",
    tag: "FIU Pick",
  },
  {
    id: "2",
    title: "Mission spotlight",
    body: "Open missions today: Finance Yourself → Business & loans, and Investing → Getting started.",
    tag: "Missions",
  },
  {
    id: "3",
    title: "Streak mindset",
    body: "One micro-lesson counts. Consistency beats a once-a-month binge.",
    tag: "Habit",
  },
];

const FRIENDS: FeedItem[] = [
  {
    id: "f1",
    title: "Alex hit Level 4",
    body: "Finished Budgeting basics — cheer them on in Social.",
    tag: "Friend",
  },
  {
    id: "f2",
    title: "Sam’s streak: 5 days",
    body: "Daily missions keep the streak alive. Friendly challenge?",
    tag: "Friend",
  },
  {
    id: "f3",
    title: "Jordan shared a win",
    body: "Paid down a high-interest card first — that’s the move.",
    tag: "Friend",
  },
];

export default function NewsScreen() {
  const [segment, setSegment] = useState<"fyp" | "friends">("fyp");
  const data = segment === "fyp" ? FOR_YOU : FRIENDS;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>FIU News</Text>
      <FIUBadge />

      <View style={styles.segmentRow}>
        <Pressable
          style={[styles.segment, segment === "fyp" && styles.segmentActive]}
          onPress={() => setSegment("fyp")}
        >
          <Ionicons
            name="sparkles"
            size={18}
            color={segment === "fyp" ? THEME.matrix : THEME.textMuted}
          />
          <Text style={[styles.segmentText, segment === "fyp" && styles.segmentTextActive]}>
            For You
          </Text>
        </Pressable>
        <Pressable
          style={[styles.segment, segment === "friends" && styles.segmentActive]}
          onPress={() => setSegment("friends")}
        >
          <Ionicons
            name="people"
            size={18}
            color={segment === "friends" ? THEME.matrix : THEME.textMuted}
          />
          <Text
            style={[styles.segmentText, segment === "friends" && styles.segmentTextActive]}
          >
            Friends
          </Text>
        </Pressable>
      </View>

      <Text style={styles.subtitle}>
        {segment === "fyp"
          ? "Curated for your money journey."
          : "Updates from people you follow (MVP mock feed)."}
      </Text>

      {data.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.tag}>{item.tag}</Text>
            <Ionicons name="chevron-forward" size={18} color={THEME.silver} />
          </View>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardBody}>{item.body}</Text>
        </View>
      ))}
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
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: THEME.matrix,
  },
  segmentRow: {
    flexDirection: "row",
    gap: 10,
  },
  segment: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: THEME.surface,
    borderWidth: 2,
    borderColor: THEME.border,
  },
  segmentActive: {
    borderColor: THEME.matrix,
    backgroundColor: THEME.matrixMuted,
  },
  segmentText: {
    fontWeight: "800",
    color: THEME.textMuted,
  },
  segmentTextActive: {
    color: THEME.matrix,
  },
  subtitle: {
    color: THEME.textSecondary,
    fontSize: 14,
    marginTop: -6,
  },
  card: {
    backgroundColor: THEME.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 2,
    borderColor: THEME.border,
    gap: 8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tag: {
    fontSize: 11,
    fontWeight: "800",
    color: THEME.core,
    textTransform: "uppercase",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: THEME.text,
  },
  cardBody: {
    color: THEME.textSecondary,
    lineHeight: 22,
    fontWeight: "600",
  },
});
