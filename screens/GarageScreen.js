// screens/GarageScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

export default function GarageScreen({ navigation, token }) {
  const [motorcycles, setMotorcycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://192.168.1.151:5001";

  // Fetch all motorcycles for the user
  const fetchMotorcycles = async () => {
    try {
      const response = await fetch(`${API_URL}/motorcycles`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setMotorcycles(data);
    } catch (error) {
      console.error("Error fetching motorcycles:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchMotorcycles);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Garage</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : motorcycles.length === 0 ? (
        <Text style={styles.empty}>No motorcycles found. Add one below.</Text>
      ) : (
        <FlatList
          data={motorcycles}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("MaintenanceList", {
                  token,
                  motorcycleId: item.id,
                  model: `${item.make} ${item.model}`,
                })
              }
            >
              <Text style={styles.makeModel}>
                {item.make} {item.model}
              </Text>
              <Text style={styles.year}>Year: {item.year}</Text>
              <Text style={styles.mileage}>Mileage: {item.mileage} mi</Text>
            </TouchableOpacity>
          )}
        />
      )}

      <View style={styles.buttonContainer}>
        <Button
          title="Add Motorcycle"
          color="#007bff"
          onPress={() => navigation.navigate("AddMotorcycle", { token })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 16,
  },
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
  makeModel: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  year: {
    color: "#ccc",
    fontSize: 14,
    marginTop: 4,
  },
  mileage: {
    color: "#aaa",
    fontSize: 14,
  },
  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 30,
    fontStyle: "italic",
  },
  buttonContainer: {
    marginTop: 20,
  },
});