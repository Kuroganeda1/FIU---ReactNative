import { THEME } from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ProgressTrackBar from "./ProgressTrackBar";

type Props = {
  xpIntoLevel: number;
  xpToNextLevel: number;
  level: number;
};

export default function XPBar({ xpIntoLevel, xpToNextLevel, level }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Level {level}</Text>
      <ProgressTrackBar
        progress={xpIntoLevel / xpToNextLevel}
        color={THEME.core}
        trackColor={THEME.track}
      />
      <Text style={styles.subText}>
        {xpIntoLevel}/{xpToNextLevel} XP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    color: THEME.heat,
    fontWeight: "800",
    fontSize: 16,
  },
  subText: {
    color: THEME.core,
    fontWeight: "700",
    fontSize: 12,
  },
});
