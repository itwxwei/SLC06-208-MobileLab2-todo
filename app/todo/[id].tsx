import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// use safe-area-context -> SafeAreaView to make sure the layout is not overlap
import { SafeAreaView } from "react-native-safe-area-context";

import { useTodos } from "../todo-store";

export default function TodoDetail() {
  const params = useLocalSearchParams();
  const todoId = String(params.id ?? "");

  const { getById, toggleDone } = useTodos();
  const item = getById(todoId);

  if (!item) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <Text style={styles.header}>Todo Detail</Text>
        <View style={styles.card}>
          <Text style={styles.value}>Todo not found.</Text>
          <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={() => router.back()}>
            <Text style={styles.btnText}>Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const statusText = item.done ? "Done ✅" : "Not done ❌";

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.header}>Todo Detail</Text>

      <View style={styles.card}>
        <View style={styles.block}>
          <Text style={styles.label}>Title</Text>
          <Text style={styles.value}>{item.title}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Todo ID</Text>
          <Text style={styles.value}>{item.id}</Text>
        </View>

        <View style={[styles.block, item.done ? styles.statusDone : styles.statusTodo]}>
          <Text style={styles.label}>Status</Text>
          <Text style={styles.value}>{statusText}</Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.btn,
            styles.primaryBtn,
            pressed && styles.pressed,
          ]}
          onPress={() => toggleDone(item.id)}
        >
          <Text style={styles.primaryBtnText}>
            {item.done ? "Mark as Not Done" : "Mark as Done"}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
          onPress={() => router.back()}
        >
          <Text style={styles.btnText}>Back</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 26, fontWeight: "700", marginBottom: 12 },

  card: { borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 14, gap: 10 },

  block: { gap: 4, paddingVertical: 2 },
  label: { fontWeight: "800", fontSize: 12, color: "#333" },
  value: { color: "#444", lineHeight: 20 },

  statusTodo: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#f7f7f7",
  },
  statusDone: {
    borderWidth: 1,
    borderColor: "#c9f5c9",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#dbffdb",
  },

  btn: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  btnText: { fontWeight: "800" },

  primaryBtn: {
    backgroundColor: "#333",
  },
  primaryBtnText: {
    fontWeight: "800",
    color: "#fff",
  },

  pressed: { opacity: 0.7 },
});
