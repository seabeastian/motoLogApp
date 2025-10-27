import React, { useState } from "react";
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function AddMotorcycleScreen({ navigation, token }) {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [mileage, setMileage] = useState("");

  const handleAdd = async () => {
    try {
      const res = await axios.post(
        "http://192.168.1.151:5001/motorcycles",
        { make, model, year: parseInt(year), mileage: parseInt(mileage) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Alert.alert("Success", "Motorcycle added successfully!");
      navigation.goBack();
    } catch (err) {
      console.log("Add error:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to add motorcycle.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Motorcycle</Text>

      <TextInput style={styles.input} placeholder="Make" value={make} onChangeText={setMake} />
      <TextInput style={styles.input} placeholder="Model" value={model} onChangeText={setModel} />
      <TextInput
        style={styles.input}
        placeholder="Year"
        value={year}
        onChangeText={setYear}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Mileage"
        value={mileage}
        onChangeText={setMileage}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    color: "#000",
  },
  button: { backgroundColor: "#007AFF", paddingVertical: 14, borderRadius: 10 },
  buttonText: { color: "#fff", fontWeight: "700", textAlign: "center", fontSize: 18 },
});