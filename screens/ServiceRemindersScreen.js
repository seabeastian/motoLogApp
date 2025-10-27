import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

export default function ServiceRemindersScreen({ token }) {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://192.168.1.151:5001";

  const fetchReminders = async () => {
    try {
      const res = await fetch(`${API_URL}/reminders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setReminders(data);
    } catch (err) {
      console.error("Error fetching reminders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loading}>Loading reminders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Service Reminders</Text>
      <FlatList
        data={reminders}
        keyExtractor={(item, index) => index.toString()}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchReminders} />
        }
        renderItem={({ item }) => {
          const overdue =
            item.current_mileage >= item.next_due_mileage ? "#dc3545" : "#28a745";
          return (
            <View style={[styles.card, { borderColor: overdue }]}>
              <Text style={styles.bike}>{item.motorcycle}</Text>
              <Text style={styles.detail}>🛠 Last Service: {item.last_service}</Text>
              <Text style={styles.detail}>📅 Next Due: {item.next_due_date}</Text>
              <Text style={styles.detail}>🧭 Next at: {item.next_due_mileage} mi</Text>
              <Text style={[styles.status, { color: overdue }]}>
                {item.current_mileage >= item.next_due_mileage
                  ? "⚠️ Service Overdue!"
                  : "✅ Up to Date"}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 16 },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  loading: { color: "#ccc", marginTop: 8 },
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  bike: { color: "#fff", fontSize: 18, fontWeight: "600" },
  detail: { color: "#ccc", fontSize: 15, marginTop: 3 },
  status: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 8,
  },
});