import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type TodoItem = {
  id: string;
  title: string;
  done: boolean;
};

export default function Index() {
  const [todoText, setTodoText] = useState("");
  const [items, setItems] = useState<TodoItem[]>([
    { id: "1", title: "Buy milk", done: false },
    { id: "2", title: "Finish Lab 2", done: true },
  ]);

  function handleAdd() {
    const t = todoText.trim();
    if (t.length === 0) return;

    const newItem: TodoItem = {
      id: String(Date.now()),
      title: t,
      done: false,
    };

    setItems([newItem, ...items]);
    setTodoText("");
  }

  function openDetail(item: TodoItem) {
    router.push(`/todo/${item.id}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo List</Text>

      <View style={styles.addBox}>
        <TextInput
          value={todoText}
          onChangeText={setTodoText}
          placeholder="Type a todo..."
          style={styles.input}
        />
        <Pressable style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addBtnText}>Add</Text>
        </Pressable>
      </View>

      <Text style={styles.tip}>Tap an item to see details</Text>

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => openDetail(item)}>
            <Text style={[styles.rowText, item.done && styles.doneText]}>
              {item.title}
            </Text>
            <Text style={styles.small}>{item.done ? "Done" : "Todo"}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 12,
  },
  addBox: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addBtn: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  addBtnText: {
    fontWeight: "700",
  },
  tip: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },
  row: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowText: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 10,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#666",
  },
  small: {
    fontSize: 12,
    color: "#555",
  },
});
