import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Calendar, DateData } from "react-native-calendars";
import { ProgressBar } from "react-native-paper";

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [tasks, setTasks] = useState([
    { id: "1", title: "Review Math Notes", completed: true },
    { id: "2", title: "Read 10 Pages of History", completed: false },
    { id: "3", title: "Practice Coding Exercises", completed: false },
  ]);

  const handleDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  // Calculate Progress
  const completedTasks = tasks.filter(task => task.completed).length;
  const progress = tasks.length > 0 ? completedTasks / tasks.length : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>StudyWise Calendar</Text>

      {/* Calendar */}
      <Calendar 
        onDayPress={handleDayPress}
        markedDates={{
          [selectedDate]: { selected: true, selectedColor: "#007AFF" }
        }}
      />

      {/* Selected Date Display */}
      {selectedDate ? (
        <Text style={styles.selectedText}>Selected Date: {selectedDate}</Text>
      ) : (
        <Text style={styles.selectedText}>Select a date to schedule a study session.</Text>
      )}

      {/* Progress Bar */}
      <Text style={styles.progressText}>Task Completion: {Math.round(progress * 100)}%</Text>
      <ProgressBar progress={progress} color="#007AFF" style={styles.progressBar} />

      {/* Task List */}
      <Text style={styles.taskHeader}>Today's Tasks</Text>
      <FlatList 
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.taskItem, item.completed && styles.completedTask]}>
            <Text style={styles.taskText}>{item.title}</Text>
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
  selectedText: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
    color: "#333",
  },
  progressText: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    marginVertical: 10,
  },
  taskHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    color: "#007AFF",
  },
  taskItem: {
    backgroundColor: "#F0F0F0",
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
  },
  completedTask: {
    backgroundColor: "#A5D6A7",
  },
  taskText: {
    fontSize: 16,
    color: "#333",
  },
});
