import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

//use safe-area-context -> SafeAreaView to make sure the layout is not overlap
import { SafeAreaView } from "react-native-safe-area-context";

import { useTodos } from "../todo-store";

export default function Index() {
  const [todoText, setTodoText] = useState("");
  const { items, addTodo } = useTodos();

  function handleAdd() {
    addTodo(todoText);
    setTodoText("");
  }

  return (
    //  edges: set the safe zone to make sure no display overlap
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.header}>Todo List</Text>

      <View style={styles.addBox}>
        <TextInput
          value={todoText}
          onChangeText={setTodoText}
          placeholder="Type a todo..."
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={handleAdd}
        />
        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}
          onPress={handleAdd}
        >
          <Text style={styles.addBtnText}>Add</Text>
        </Pressable>
      </View>

      <Text style={styles.tip}>Tap an item to see details</Text>

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => {
          const cardBg = item.done ? styles.cardDone : styles.cardTodo;
          const badgeBg = item.done ? styles.badgeDone : styles.badgeTodo;
          const badgeText = item.done ? "DONE" : "TODO";

          return (
            <Pressable
              onPress={() => router.push(`/todo/${item.id}`)}
              style={({ pressed }) => [styles.row, cardBg, pressed && styles.rowPressed]}
            >
              <View style={styles.left}>
                <Text style={[styles.rowText, item.done && styles.doneText]} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.subText}>ID: {item.id}</Text>
              </View>

              <View style={[styles.badge, badgeBg]}>
                <Text style={styles.badgeText}>{badgeText}</Text>
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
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
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addBtn: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: {
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },

  tip: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },

  row: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowPressed: {
    transform: [{ scale: 0.99 }],
  },

  cardTodo: {
    backgroundColor: "#ffffff",
  },
  cardDone: {
    backgroundColor: "#f3fff3",
  },

  left: {
    flex: 1,
    marginRight: 10,
    gap: 4,
  },
  rowText: {
    fontSize: 16,
    fontWeight: "700",
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#666",
  },
  subText: {
    fontSize: 12,
    color: "#777",
  },

  badge: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
    minWidth: 64,
    alignItems: "center",
  },
  badgeTodo: {
    backgroundColor: "#f7f7f7",
  },
  badgeDone: {
    backgroundColor: "#dbffdb",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
