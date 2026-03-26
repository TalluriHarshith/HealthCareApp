import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    // After 3 seconds go to Login
    setTimeout(() => {
      router.replace("/(auth)/login");
    }, 3000);
  }, []);

  return (
    <View style={styles.container}>
      {/* App Logo */}
      <Text style={styles.logo}>🏥</Text>

      {/* App Name */}
      <Text style={styles.appName}>HealthCare Monitor</Text>

      {/* Tagline */}
      <Text style={styles.tagline}>Your Personal Health Assistant</Text>

      {/* Loading Spinner */}
      <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2196F3",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: "#E3F2FD",
    marginBottom: 40,
  },
  loader: {
    marginTop: 20,
  },
});
