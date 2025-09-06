import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView, TextInput } from "react-native";
import React, { useState } from "react";
import Ionicons from "react-native-vector-icons/Ionicons";

const Profile = () => {
  const [hobbies, setHobbies] = useState([
    "Photography Adventures and Tips",
    "Travel Memories and Stories",
  ]);
  const [input, setInput] = useState("");

  const addHobby = () => {
    if (input.trim().length > 0) {
      setHobbies([...hobbies, input.trim()]);
      setInput("");
    }
  };

  const removeHobby = (index) => {
    const newList = [...hobbies];
    newList.splice(index, 1);
    setHobbies(newList);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Info */}
      <Image
        source={{ uri: "https://i.pravatar.cc/150?img=12" }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Musab Ali Mukhtar</Text>
      <Text style={styles.subtitle}>UI Developer @ Somalia/Mogadisho/Dharkenley</Text>
      <Text style={styles.bio}>
        Detail-oriented UI Developer focused on responsive designs: skilled at
        transforming complex ideas into elegant solutions. 🚀🎨
      </Text>

      {/* Tabs simulation */}
      <View style={styles.tabContainer}>
        <Text style={styles.activeTab}>Fun Hobbies</Text>
        <Text style={styles.inactiveTab}>Career Path</Text>
        <Text style={styles.inactiveTab}>Bookmarks</Text>
      </View>

      {/* Input + Add */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter your fun hobbies"
          placeholderTextColor="#ccc"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addHobby}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Hobbies List */}
      {hobbies.map((hobby, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.cardText}>{hobby}</Text>
          <TouchableOpacity onPress={() => removeHobby(idx)}>
            <Ionicons name="trash" size={22} color="white" />
          </TouchableOpacity>
        </View>
      ))}

      {/* Bottom social icons */}
      <View style={styles.socialRow}>
        {["logo-facebook", "logo-xing", "logo-instagram", "logo-linkedin", "logo-github", "mail"].map((icon, i) => (
          <TouchableOpacity key={i} style={styles.iconCircle}>
            <Ionicons name={icon} size={22} color="white" />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: "center", padding: 20, backgroundColor: "#0B3948" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 20, fontWeight: "bold", color: "white" },
  subtitle: { fontSize: 14, fontStyle: "italic", color: "#cfcfcf", marginBottom: 10 },
  bio: { textAlign: "center", fontSize: 14, color: "white", marginBottom: 20 },

  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#0F4C5C",
    borderRadius: 10,
    marginBottom: 15,
  },
  activeTab: { flex: 1, textAlign: "center", padding: 8, color: "white", fontWeight: "bold" },
  inactiveTab: { flex: 1, textAlign: "center", padding: 8, color: "#777" },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    width: "100%",
  },
  input: {
    flex: 1,
    backgroundColor: "#135D66",
    borderRadius: 10,
    paddingHorizontal: 10,
    color: "white",
  },
  addBtn: {
    marginLeft: 8,
    backgroundColor: "#00C897",
    borderRadius: 10,
    padding: 10,
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: 15,
    marginVertical: 5,
    borderRadius: 12,
    backgroundColor: "#00C897",
  },
  cardText: { color: "white", fontWeight: "bold" },

  socialRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    width: "100%",
  },
  iconCircle: {
    backgroundColor: "#1F1D36",
    borderRadius: 50,
    padding: 10,
    marginHorizontal: 5,
  },
});
