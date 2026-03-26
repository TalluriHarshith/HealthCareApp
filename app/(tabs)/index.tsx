import { router } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>HealthCare Monitor</Text>
        <Text style={styles.welcome}>Welcome, Patient 👋</Text>
        <Text style={styles.subtitle}>Upload lab reports and get guidance</Text>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/(tabs)/upload")}
        >
          <Text style={styles.cardIcon}>📤</Text>
          <Text style={styles.cardTitle}>Upload Report</Text>
          <Text style={styles.cardDesc}>PDF / Image</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/report-analysis")}
        >
          <Text style={styles.cardIcon}>📊</Text>
          <Text style={styles.cardTitle}>Analysis</Text>
          <Text style={styles.cardDesc}>View results</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/(tabs)/tips")}
        >
          <Text style={styles.cardIcon}>💡</Text>
          <Text style={styles.cardTitle}>Health Tips</Text>
          <Text style={styles.cardDesc}>Daily guidance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/(tabs)/profile")}
        >
          <Text style={styles.cardIcon}>👤</Text>
          <Text style={styles.cardTitle}>Profile</Text>
          <Text style={styles.cardDesc}>Your details</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Reports (Dummy) */}
      <Text style={styles.sectionTitle}>Recent Reports</Text>

      <View style={styles.reportItem}>
        <View style={styles.reportLeft}>
          <Text style={styles.reportTitle}>CBC Report</Text>
          <Text style={styles.reportMeta}>Uploaded: 2026-03-17</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Processed</Text>
        </View>
      </View>

      <View style={styles.reportItem}>
        <View style={styles.reportLeft}>
          <Text style={styles.reportTitle}>Lipid Profile</Text>
          <Text style={styles.reportMeta}>Uploaded: 2026-03-15</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: "#FFF3E0" }]}>
          <Text style={[styles.badgeText, { color: "#E65100" }]}>Pending</Text>
        </View>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },

  header: {
    backgroundColor: "#2196F3",
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  appTitle: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  welcome: { color: "#E3F2FD", marginTop: 8, fontSize: 16, fontWeight: "600" },
  subtitle: { color: "#E3F2FD", marginTop: 4, fontSize: 13 },

  sectionTitle: {
    marginTop: 18,
    marginBottom: 10,
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 10,
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  cardIcon: { fontSize: 34, marginBottom: 8 },
  cardTitle: { fontSize: 15, fontWeight: "700", color: "#333" },
  cardDesc: { fontSize: 12, color: "#777", marginTop: 3 },

  reportItem: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
  },
  reportLeft: { flex: 1, paddingRight: 10 },
  reportTitle: { fontSize: 14, fontWeight: "700", color: "#333" },
  reportMeta: { fontSize: 12, color: "#777", marginTop: 4 },

  badge: {
    backgroundColor: "#E8F5E9",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: { color: "#1B5E20", fontSize: 12, fontWeight: "700" },
});
