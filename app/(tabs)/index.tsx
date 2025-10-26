// screens/HomeScreen.tsx

import { useAuth, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type RootStackParamList = {
  Home: undefined;
  AddClass: undefined;
  ClassDetail: { classId: string };
};

const dummyClasses = [
  { id: "c1", name: "English 101" },
  { id: "c2", name: "Calculus II" },
  { id: "c3", name: "Physics: Mechanics" },
];

export default function HomeScreen() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>
        Welcome, {user?.firstName || "Student"}!
      </Text>

      <View style={styles.headerRow}>
        <Text style={styles.title}>Your Classes</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("AddClass")}
        >
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add Class</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={dummyClasses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.classCard}
            onPress={() => navigation.navigate("ClassDetail", { classId: item.id })}
          >
            <Text style={styles.className}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.signOutButton} onPress={() => signOut()}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#fff",
  },
  greeting: {
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 10,
    color: "#333",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007AFF",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    marginLeft: 5,
    fontWeight: "600",
  },
  classCard: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#F2F2F7",
    marginBottom: 10,
  },
  className: {
    fontSize: 16,
    fontWeight: "600",
  },
  signOutButton: {
    marginTop: 20,
    backgroundColor: "#D32F2F",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  signOutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
