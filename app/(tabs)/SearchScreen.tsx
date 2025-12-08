import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import BlueHeader from "../components/BlueHeader";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme";
import { useRouter } from "expo-router";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const openCategory = (category: string) => {
    router.push({
      pathname: "/CategoryScreen",   // ⭐ corrected (outside tabs)
      params: { category },
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <BlueHeader title="Search" subtitle="Find your documents" />

      <ScrollView style={styles.container}>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#777" />
          <TextInput
            placeholder="Search by name or type"
            placeholderTextColor="#777"
            style={styles.searchInput}
            onChangeText={setQuery}
          />
        </View>

        {/* Recently Searched */}
        <Text style={styles.subHeading}>Recent Searches</Text>

        <View style={styles.recentList}>
          <TouchableOpacity style={styles.recentItem}>
            <Ionicons name="search" size={18} color={colors.primary} />
            <Text style={styles.recentText}>Aadhaar Card</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.recentItem}>
            <Ionicons name="search" size={18} color={colors.primary} />
            <Text style={styles.recentText}>PAN Card</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.recentItem}>
            <Ionicons name="search" size={18} color={colors.primary} />
            <Text style={styles.recentText}>Degree Certificate</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <Text style={[styles.subHeading, { marginTop: 15 }]}>
          Categories
        </Text>

        <View style={styles.grid}>

          {/* Identity */}
          <TouchableOpacity
            style={styles.gridItem}
            onPress={() => openCategory("identity")}
          >
            <Ionicons name="id-card" size={28} color={colors.primary} />
            <Text style={styles.gridText}>Identity</Text>
          </TouchableOpacity>

          {/* Education */}
          <TouchableOpacity
            style={styles.gridItem}
            onPress={() => openCategory("education")}
          >
            <Ionicons name="school" size={28} color={colors.primary} />
            <Text style={styles.gridText}>Education</Text>
          </TouchableOpacity>

          {/* NCVET */}
          <TouchableOpacity
            style={styles.gridItem}
            onPress={() => openCategory("ncvet")}
          >
            <Ionicons name="briefcase" size={28} color={colors.primary} />
            <Text style={styles.gridText}>NCVET</Text>
          </TouchableOpacity>

          {/* Others */}
          <TouchableOpacity
            style={styles.gridItem}
            onPress={() => openCategory("others")}
          >
            <Ionicons name="document-text" size={28} color={colors.primary} />
            <Text style={styles.gridText}>Others</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, marginTop: -10 },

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
    marginLeft: 8,
    flex: 1,
    fontSize: 16,
  },

  subHeading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  recentList: {
    marginBottom: 20,
  },

  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  recentText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  gridItem: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },

  gridText: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "600",
  },
});
