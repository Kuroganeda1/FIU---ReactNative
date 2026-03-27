import { THEME } from "@/constants/theme";
import React from "react";
import { StyleSheet, View } from "react-native";

type Props = {
  progress: number;
  color?: string;
  trackColor?: string;
  height?: number;
};

export default function ProgressTrackBar({
  progress,
  color = THEME.matrix,
  trackColor = THEME.track,
  height = 12,
}: Props) {
  return (
    <View style={[styles.track, { backgroundColor: trackColor, height }]}>
      <View
        style={[
          styles.fill,
          {
            backgroundColor: color,
            width: `${Math.max(0, Math.min(progress, 1)) * 100}%`,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: "100%",
    borderRadius: 999,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 999,
  },
});
