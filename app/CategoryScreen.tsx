import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";
import BlueHeader from "./components/BlueHeader"; // ⭐ Added

export default function CategoryScreen() {
  const { category } = useLocalSearchParams();
  const router = useRouter();

  // Mapping of documents by category
  const categoryDocs: Record<string, any[]> = {
    identity: [
      {
        id: "aadhaar",
        name: "Aadhaar Card",
        issuer: "UIDAI",
        icon: "id-card",
      },
      {
        id: "pan",
        name: "PAN Card",
        issuer: "Income Tax Department",
        icon: "card",
      },
    ],

    education: [
      {
        id: "degree",
        name: "Degree Certificate",
        issuer: "University",
        icon: "school",
      },
    ],

    ncvet: [
      {
        id: "NCVET",
        name: "NCVET",
        issuer: "NCVET",
        icon: "receipt",
      },
    ],

    others: [
      {
        id: "dl",
        name: "Driving License",
        issuer: "RTO",
        icon: "car",
      },
      {
        id: "health",
        name: "Health Insurance",
        issuer: "Insurance Provider",
        icon: "medkit",
      },
    ],
  };

  const docs = categoryDocs[String(category)] || [];

  const openDocument = (doc: any) => {
    router.push({
      pathname: "/DocDetailScreen",
      params: {
        docId: doc.id,
        name: doc.name,
        issuer: doc.issuer,
        type: doc.id, // ⭐ important for dynamic fields
      },
    });
  };

  return (
    <View style={{ flex: 1 }}>
      {/* ⭐ Blue DigiLocker Header */}
      <BlueHeader
        title={String(category).toUpperCase()}
        subtitle="Select a document"
      />

      {/* Document List */}
      <ScrollView contentContainerStyle={styles.container}>
        {docs.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.docCard}
            onPress={() => openDocument(item)}
          >
            <Ionicons name={item.icon as any} size={50} color={colors.primary} />
            <Text style={styles.docTitle}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingTop: 10,
  },

  docCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },

  docTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
});
