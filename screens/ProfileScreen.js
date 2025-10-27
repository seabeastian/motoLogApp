import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
} from "react-native";
import axios from "axios";

export default function ProfileScreen({ navigation, token, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://192.168.1.151:5001";

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [userRes, bikesRes] = await Promise.all([
          axios.get(`${API_URL}/profile`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/motorcycles`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setProfile(userRes.data);

        // Compute dashboard stats
        let totalCost = 0;
        let totalRecords = 0;
        let lastService = "N/A";

        for (const bike of bikesRes.data) {
          const maintRes = await axios.get(`${API_URL}/maintenance/${bike.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          totalRecords += maintRes.data.length;
          for (const rec of maintRes.data) {
            totalCost += parseFloat(rec.cost || 0);
            if (!lastService || rec.date > lastService) lastService = rec.date;
          }
        }

        setStats({
          totalBikes: bikesRes.data.length,
          totalRecords,
          totalCost,
          lastService,
        });
      } catch (err) {
        console.log("Profile fetch error:", err.response?.data || err.message);
        Alert.alert("Error", "Unable to load profile. Please log in again.");
        onLogout();
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Profile not available.</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#FF3B30" }]}
          onPress={onLogout}
        >
          <Text style={styles.buttonText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Welcome,{" "}
        {profile.username === profile.email ? "Rider" : profile.username} 👋
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{profile.email}</Text>

        <Text style={styles.label}>User ID:</Text>
        <Text style={styles.value}>{profile.id}</Text>
      </View>

      {stats && (
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>📊 Rider Dashboard</Text>

          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>🏍 Motorcycles:</Text>
            <Text style={styles.statsValue}>{stats.totalBikes}</Text>
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>🧾 Maintenance Records:</Text>
            <Text style={styles.statsValue}>{stats.totalRecords}</Text>
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>💰 Total Cost:</Text>
            <Text style={styles.statsValue}>
              ${stats.totalCost.toFixed(2)}
            </Text>
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>🛠 Last Service:</Text>
            <Text style={styles.statsValue}>{stats.lastService}</Text>
          </View>
        </View>
      )}

      {/* My Garage */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#007AFF" }]}
        onPress={() => navigation.navigate("Garage")}
      >
        <Text style={styles.buttonText}>My Garage</Text>
      </TouchableOpacity>

      {/* Service Reminders */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#17a2b8" }]}
        onPress={() => navigation.navigate("ServiceReminders")}
      >
        <Text style={styles.buttonText}>Service Reminders</Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#FF3B30" }]}
        onPress={onLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#111",
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },
  loadingText: { color: "#ccc", marginTop: 10 },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    width: "95%",
    backgroundColor: "#222",
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#333",
  },
  label: { color: "#aaa", fontSize: 15, marginTop: 6 },
  value: { color: "#fff", fontSize: 16, fontWeight: "500" },
  statsCard: {
    width: "95%",
    backgroundColor: "#1c1c1c",
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#333",
  },
  statsTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  statsLabel: { color: "#ccc", fontSize: 16 },
  statsValue: { color: "#fff", fontSize: 16, fontWeight: "600" },
  button: {
    width: "95%",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 18,
  },
  errorText: { color: "#FF3B30", fontSize: 16, marginBottom: 15 },
});