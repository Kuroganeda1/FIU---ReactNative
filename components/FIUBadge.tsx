import { THEME } from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

/** FIU mark with a compact "device ring" look (fan-inspired tech aesthetic). */
export default function FIUBadge() {
  return (
    <View style={styles.outer}>
      <View style={styles.innerRing}>
        <View style={styles.core} />
        <Text style={styles.text}>FIU</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignSelf: "flex-start",
    borderRadius: 999,
    borderWidth: 2,
    borderColor: THEME.matrix,
    padding: 3,
    backgroundColor: THEME.surface,
  },
  innerRing: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: THEME.screen,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: THEME.borderGlow,
  },
  core: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: THEME.matrix,
    shadowColor: THEME.matrix,
    shadowOpacity: 0.9,
    shadowRadius: 6,
  },
  text: {
    color: THEME.matrix,
    fontWeight: "900",
    letterSpacing: 1.2,
    fontSize: 13,
  },
});
