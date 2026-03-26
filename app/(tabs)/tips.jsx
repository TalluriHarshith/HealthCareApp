import { ScrollView, StyleSheet, Text, View } from "react-native";

const healthTips = [
  {
    id: 1,
    icon: "💧",
    title: "Stay Hydrated",
    tip: "Drink at least 8 glasses of water daily to keep your body healthy.",
    color: "#E3F2FD",
  },
  {
    id: 2,
    icon: "🥗",
    title: "Eat Balanced Diet",
    tip: "Include fruits, vegetables, proteins and whole grains in your meals.",
    color: "#E8F5E9",
  },
  {
    id: 3,
    icon: "🏃",
    title: "Exercise Regularly",
    tip: "At least 30 minutes of physical activity every day keeps diseases away.",
    color: "#FFF3E0",
  },
  {
    id: 4,
    icon: "😴",
    title: "Sleep Well",
    tip: "Get 7-8 hours of sleep every night for proper body recovery.",
    color: "#F3E5F5",
  },
  {
    id: 5,
    icon: "🚭",
    title: "Avoid Smoking",
    tip: "Smoking causes serious health issues. Quit smoking for a better life.",
    color: "#FCE4EC",
  },
  {
    id: 6,
    icon: "🧘",
    title: "Manage Stress",
    tip: "Practice meditation and yoga to keep your mental health in check.",
    color: "#E0F7FA",
  },
];

export default function HealthTipsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>💡 Health Tips</Text>
      <Text style={styles.subHeader}>Follow these tips for a healthy life</Text>

      {healthTips.map((item) => (
        <View
          key={item.id}
          style={[styles.card, { backgroundColor: item.color }]}
        >
          <Text style={styles.cardIcon}>{item.icon}</Text>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardTip}>{item.tip}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 15,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2196F3",
    marginTop: 50,
    marginBottom: 5,
  },
  subHeader: {
    fontSize: 14,
    color: "#888",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardIcon: {
    fontSize: 36,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  cardTip: {
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },
});
