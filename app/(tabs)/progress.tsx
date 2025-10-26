import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { ProgressBar } from "react-native-paper";

export default function ProgressScreen() {
  const [studyProgress, setStudyProgress] = useState([
    { subject: "Math", progress: 0.8, studyTime: 40 },   // 80% completed, 40 hours
    { subject: "Science", progress: 0.6, studyTime: 30 }, // 60% completed, 30 hours
    { subject: "History", progress: 0.5, studyTime: 25 }, // 50% completed, 25 hours
    { subject: "English", progress: 0.7, studyTime: 35 }, // 70% completed, 35 hours
    { subject: "Programming", progress: 0.9, studyTime: 45 }, // 90% completed, 45 hours
  ]);

  // Calculate overall progress
  const totalProgress =
    studyProgress.reduce((sum, subject) => sum + subject.progress, 0) /
    studyProgress.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Study Progress</Text>

      {/* Overall Progress Bar */}
      <Text style={styles.progressText}>Overall Completion: {Math.round(totalProgress * 100)}%</Text>
      <ProgressBar progress={totalProgress} color="#007AFF" style={styles.progressBar} />

      {/* Subject-wise Progress and Study Time */}
      <Text style={styles.sectionTitle}>Subject-wise Progress</Text>
      <FlatList 
        data={studyProgress}
        keyExtractor={(item) => item.subject}
        renderItem={({ item }) => (
          <View style={styles.subjectContainer}>
            <Text style={styles.subjectText}>{item.subject}</Text>
            <ProgressBar progress={item.progress} color="#4CAF50" style={styles.subjectBar} />
            <Text style={styles.studyTimeText}>
              Study Time: {item.studyTime} hours
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#007AFF",
  },
  progressText: {
    marginTop: 10,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    color: "#007AFF",
  },
  subjectContainer: {
    marginVertical: 10,
  },
  subjectText: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subjectBar: {
    height: 8,
    borderRadius: 4,
  },
  studyTimeText: {
    fontSize: 14,
    marginTop: 5,
    fontStyle: "italic",
    color: "#007AFF",
  },
});
