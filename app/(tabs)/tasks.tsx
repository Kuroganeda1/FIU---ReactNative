import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function StudySession() {
  const [timeLeft, setTimeLeft] = useState(1500); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [task, setTask] = useState("Study Math Chapter 5");
  const [todos, setTodos] = useState([
    { id: "1", title: "Review notes", completed: false },
    { id: "2", title: "Solve 5 practice problems", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning, timeLeft]);

  // Start/Pause Timer
  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  // Reset Timer
  const resetTimer = () => {
    setTimeLeft(1500); // Reset to 25 minutes
    setIsRunning(false);
  };

  // Convert timeLeft to MM:SS formatM
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Add To-Do
  const addTodo = () => {
    if (newTodo.trim() !== "") {
      setTodos([...todos, { id: String(todos.length + 1), title: newTodo, completed: false }]);
      setNewTodo("");
    }
  };

  // Toggle To-Do Completion
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Study Session</Text>

      {/* Timer Section */}
      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.timerButton} onPress={toggleTimer}>
            <Text style={styles.timerButtonText}>{isRunning ? "Pause" : "Start"}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resetButton} onPress={resetTimer}>
            <Text style={styles.timerButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Task Title */}
      <Text style={styles.taskTitle}>Current Task: {task}</Text>

      {/* To-Do List */}
      <Text style={styles.subTitle}>To-Do List</Text>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.todoItem} onPress={() => toggleTodo(item.id)}>
            <MaterialIcons
              name={item.completed ? "check-circle" : "radio-button-unchecked"}
              size={20}
              color={item.completed ? "#4CAF50" : "#D32F2F"}
              style={styles.todoIcon}
            />
            <Text style={[styles.todoText, item.completed && styles.completedText]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Add To-Do Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a to-do"
          value={newTodo}
          onChangeText={setNewTodo}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <MaterialIcons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#007AFF",
  },
  timerContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 10,
  },
  timerButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 10,
  },
  resetButton: {
    backgroundColor: "#FF3B30",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  timerButtonText: {
    color: "#fff",
    fontSize: 18,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#f8f8f8",
    marginVertical: 5,
    borderRadius: 5,
  },
  todoIcon: {
    marginRight: 10,
  },
  todoText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#4CAF50",
  },
  inputContainer: {
    flexDirection: "row",
    marginTop: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
});




