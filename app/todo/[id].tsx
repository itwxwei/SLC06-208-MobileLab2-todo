import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function TodoDetail() {
  const params = useLocalSearchParams();
  const id = String(params.id ?? "");

  const [done, setDone] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo Detail</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Todo ID</Text>
        <Text style={styles.value}>{id || "(missing)"}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Notes</Text>
        <Text style={styles.value}>This is placeholder detail text for the lab.</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Status</Text>
        <Text style={styles.value}>{done ? "Done ✅" : "Not done ❌"}</Text>

        <Pressable style={styles.btn} onPress={() => setDone(!done)}>
          <Text style={styles.btnText}>{done ? "Mark as Not Done" : "Mark as Done"}</Text>
        </Pressable>

        <Pressable style={[styles.btn, { marginTop: 10 }]} onPress={() => router.back()}>
          <Text style={styles.btnText}>Back</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 20, backgroundColor: "#fff" },
  header: { fontSize: 26, fontWeight: "700", marginBottom: 12 },
  card: { borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 14 },
  label: { fontWeight: "700", marginBottom: 4 },
  value: { color: "#444", lineHeight: 20 },
  btn: { borderWidth: 1, borderColor: "#333", borderRadius: 10, paddingVertical: 10, alignItems: "center", marginTop: 14 },
  btnText: { fontWeight: "700" },
});
