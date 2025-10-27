// screens/AddMaintenanceScreen.js
import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert } from "react-native";

export default function AddMaintenanceScreen({ route, navigation }) {
  const { token, motorcycleId } = route.params;
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [cost, setCost] = useState("");
  const [mileage, setMileage] = useState("");

  const API_URL = "http://192.168.1.151:5001";

  const addRecord = async () => {
    if (!date || !description) {
      Alert.alert("Error", "Date and description are required.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/maintenance/${motorcycleId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          date,
          description,
          cost: parseFloat(cost) || 0,
          mileage: parseInt(mileage) || 0,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Success", "Maintenance record added.");
        navigation.goBack();
      } else {
        Alert.alert("Error", data.error || "Failed to add record.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Network issue.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Maintenance Record</Text>

      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        placeholderTextColor="#888"
        value={date}
        onChangeText={setDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        placeholderTextColor="#888"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Cost"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={cost}
        onChangeText={setCost}
      />
      <TextInput
        style={styles.input}
        placeholder="Mileage"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={mileage}
        onChangeText={setMileage}
      />

      <Button title="Save Record" onPress={addRecord} color="#007bff" />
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
  input: {
    backgroundColor: "#222",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
});