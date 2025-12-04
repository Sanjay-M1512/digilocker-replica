import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Linking,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import BlueHeader from "../components/BlueHeader";
import { api } from "../../api";
import { colors } from "../../theme";

export default function HomeScreen() {
  const [docs, setDocs] = useState<any[]>([]);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const savedPhone = await AsyncStorage.getItem("phone");
      if (!savedPhone) return;

      setPhone(savedPhone);

      const res = await api.get(`/certificate/get/${savedPhone}`);
      const list = res.data.certificates || [];

      // newest first
      const sorted = [...list].reverse();

      setDocs(sorted);
    } catch (err) {
      console.log("HomeScreen fetch error", err);
    }
  };

  const downloadFile = (url: string) => {
    Linking.openURL(url);
  };

  // top card section (2 items)
  const topCards = docs.slice(0, 2);

  // recently added section (3 items)
  const recentDocs = docs.slice(0, 3);

  return (
    <View style={{ flex: 1 }}>
      <BlueHeader title="Welcome" subtitle="Your Digital Documents" />

      <ScrollView style={styles.content}>
        
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#777" />
          <TextInput
            placeholder="Search documents"
            placeholderTextColor="#777"   // ← ADD THIS
            style={styles.searchInput}
            color="#000"                // ← AND ADD THIS
          />
        </View>

        {/* Your Documents Section */}
        <Text style={styles.sectionTitle}>Your Documents</Text>

        <View style={styles.cardsRow}>
          {topCards.length === 0 ? (
            <Text style={{ color: "#777" }}>No documents available</Text>
          ) : (
            topCards.map((doc, i) => (
              <TouchableOpacity
                key={i}
                style={styles.card}
                onPress={() => downloadFile(doc.ipfs_url)}
              >
                <Ionicons name="document-text" size={32} color={colors.primary} />
                <Text style={styles.cardText}>{doc.certificate_name}</Text>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Recently Added */}
        <Text style={styles.sectionTitle}>Recently Added</Text>

        {recentDocs.length === 0 ? (
          <Text style={{ color: "#777", marginTop: 10 }}>No recently added files</Text>
        ) : (
          recentDocs.map((doc, index) => (
            <TouchableOpacity
              key={index}
              style={styles.recentCard}
              onPress={() => downloadFile(doc.ipfs_url)}
            >
              <Ionicons name="document-outline" size={30} color={colors.primary} />

              <View style={{ marginLeft: 12 }}>
                <Text style={styles.recentTitle}>{doc.certificate_name}</Text>
                <Text style={styles.recentDate}>
                  Uploaded: {doc.uploaded_at.substring(0, 10)}
                </Text>
              </View>

              <Ionicons
                name="download-outline"
                size={22}
                color="#999"
                style={{ marginLeft: "auto" }}
              />
            </TouchableOpacity>
          ))
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, marginTop: -10 },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
  },

  searchInput: {
    marginLeft: 10,
    flex: 1,
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    marginTop: 10,
  },

  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },

  cardText: {
    marginTop: 10,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },

  recentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },

  recentTitle: { fontWeight: "700", fontSize: 16 },
  recentDate: { fontSize: 12, color: "#666" },
});
