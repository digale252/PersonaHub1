import { View, Text, StyleSheet, FlatList } from "react-native";

const activities = [
  { id: "1", title: "✅ Completed UI design task" },
  { id: "2", title: "📷 Uploaded 5 new photos" },
  { id: "3", title: "✈️ Added new travel memory" },
];

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}> Dashboard Overview</Text>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>12</Text>
          <Text style={styles.cardLabel}>Projects</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>34</Text>
          <Text style={styles.cardLabel}>Hobbies</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>5</Text>
          <Text style={styles.cardLabel}>Trips</Text>
        </View>
      </View>

      {/* Recent Activity */}
      <Text style={styles.subHeader}>Recent Activity</Text>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityCard}>
            <Text style={styles.activityText}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#082032" },
  header: { fontSize: 22, fontWeight: "bold", color: "white", marginBottom: 15 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  card: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: "#334756",
    borderRadius: 12,
    alignItems: "center",
    padding: 15,
  },
  cardNumber: { fontSize: 20, fontWeight: "bold", color: "#00C897" },
  cardLabel: { fontSize: 12, color: "white" },
  subHeader: { fontSize: 18, fontWeight: "bold", color: "white", marginBottom: 10 },
  activityCard: {
    backgroundColor: "#2C394B",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  activityText: { color: "white" },
});
