import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import BlueHeader from "../components/BlueHeader";
import { colors } from "../../theme";
import { useRouter } from "expo-router";

export default function MenuScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const savedName = await AsyncStorage.getItem("name");
    const savedPhone = await AsyncStorage.getItem("phone");

    if (savedName) setName(savedName);
    if (savedPhone) setPhone(savedPhone);
  };

  const logout = async () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.clear();
          router.replace("/(tabs)/HomeScreen");  // ⭐ Redirect to HomeScreen
        },
      },
    ]);
  };


  return (
    <View style={{ flex: 1 }}>
      <BlueHeader title="Profile" subtitle="Manage your account" />

      <ScrollView style={styles.container}>
        {/* Profile Section */}
        <View style={styles.profileBox}>
          <Ionicons name="person-circle-outline" size={80} color={colors.primary} />
          <Text style={styles.name}>{name || "User"}</Text>
          <Text style={styles.phone}>{phone}</Text>
        </View>

        {/* Options */}
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="person-outline" size={24} color={colors.primary} />
          <Text style={styles.optionText}>Edit Profile (Coming Soon)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="lock-closed-outline" size={24} color={colors.primary} />
          <Text style={styles.optionText}>Security Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="help-circle-outline" size={24} color={colors.primary} />
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
          <Text style={styles.optionText}>About App</Text>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: -10,
  },

  profileBox: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 25,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginTop: 10,
  },

  phone: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 12,
  },

  optionText: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "500",
  },

  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },

  logoutText: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "700",
  },
});
