import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const hobbies = [
    "Reading", "Gaming", "Basketball", "Cooking",
    "Listening to music", "Watching movies", "Coding", "Traveling",
    "Photography", "Hiking", "Drawing", "Swimming",
  ];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor="#333" />

        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("./assets/icon.jpg")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Your Name</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* BODY (scrollable) */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.heading}>About Me</Text>
          <Text style={styles.paragraph}>
            I am a second-year IT student who loves building mobile apps and
            learning new tools.
          </Text>

          <Text style={styles.heading}>Hobbies</Text>
          {hobbies.map((h, i) => (
            <Text key={i} style={styles.hobby}>• {h}</Text>
          ))}

          <Text style={styles.heading}>Online Photo (uri)</Text>
          <Image
            source={{ uri: "./assets/profile.png" }}
            style={styles.onlineImage}
          />
        </ScrollView>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Your Name</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#333" },

  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    backgroundColor: "#333",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 10,
  },
  name: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  course: { fontSize: 14, color: "#ddd", marginTop: 4 },

  body: { flex: 1, backgroundColor: "#f2f2f2" },
  bodyContent: { padding: 16 },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 6,
    color: "#222",
  },
  paragraph: { fontSize: 14, color: "#444", lineHeight: 20 },
  hobby: { fontSize: 14, color: "#444", marginVertical: 2, marginLeft: 8 },
  onlineImage: {
    width: 300,
    height: 200,
    borderRadius: 8,
    marginTop: 6,
    marginBottom: 20,
  },

  footer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    backgroundColor: "#333",
  },
  footerText: { color: "#fff", fontSize: 12 },
});