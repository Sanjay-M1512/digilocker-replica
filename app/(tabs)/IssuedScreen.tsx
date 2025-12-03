import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../api";
import { colors } from "../../theme";
import BlueHeader from "../components/BlueHeader";
import * as Linking from "expo-linking";   // ⭐ Download handler

export default function IssuedScreen() {
  const [docs, setDocs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const savedPhone = await AsyncStorage.getItem("phone");
      console.log("📞 Saved Phone:", savedPhone);

      if (!savedPhone) {
        setLoading(false);
        return;
      }

      setPhone(savedPhone);

      const res = await api.get(`/certificate/get/${savedPhone}`);
      setDocs(res.data.certificates || []);
    } catch (err) {
      console.log("Error fetching docs", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <BlueHeader title="Issued Documents" subtitle="All your saved files" />

      <ScrollView style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : docs.length === 0 ? (
          <Text style={styles.noDocsText}>No documents found.</Text>
        ) : (
          docs.map((doc, index) => (
            <TouchableOpacity
              key={index}
              style={styles.docCard}
              onPress={() => {
                console.log("⬇️ Downloading:", doc.ipfs_url);
                Linking.openURL(doc.ipfs_url);  // ⭐ Direct download
              }}
            >
              <Ionicons
                name="document-text-outline"
                size={32}
                color={colors.primary}
              />

              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={styles.docTitle}>{doc.certificate_name}</Text>
                <Text style={styles.docType}>{doc.certificate_type}</Text>
                <Text style={styles.dateText}>
                  Uploaded: {doc.uploaded_at.substring(0, 10)}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={22} color="#999" />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    marginTop: -10,
  },

  noDocsText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#555",
  },

  docCard: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#eee",
  },

  docTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  docType: {
    fontSize: 13,
    color: colors.primary,
    marginTop: 2,
  },

  dateText: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
});
