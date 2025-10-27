// screens/MaintenanceListScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function MaintenanceListScreen({ route, navigation }) {
  const { token, motorcycleId, model } = route.params;
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://192.168.1.151:5001";

  const fetchRecords = async () => {
    try {
      const response = await fetch(`${API_URL}/maintenance/${motorcycleId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setRecords(data);
      } else {
        console.error("Unexpected response:", data);
      }
    } catch (error) {
      console.error("Error fetching maintenance:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchRecords);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{model} Maintenance</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : records.length === 0 ? (
        <Text style={styles.empty}>No maintenance records yet.</Text>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.detail}>Mileage: {item.mileage} mi</Text>
              <Text style={styles.detail}>Cost: ${item.cost.toFixed(2)}</Text>
            </View>
          )}
        />
      )}

      <Button
        title="Add Maintenance"
        color="#007bff"
        onPress={() =>
          navigation.navigate("AddMaintenance", {
            token,
            motorcycleId,
            model,
          })
        }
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
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#222",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#333",
  },
  date: { color: "#ddd", fontWeight: "bold", fontSize: 16 },
  description: { color: "#fff", fontSize: 15, marginTop: 4 },
  detail: { color: "#ccc", fontSize: 14 },
  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 30,
    fontStyle: "italic",
  },
});