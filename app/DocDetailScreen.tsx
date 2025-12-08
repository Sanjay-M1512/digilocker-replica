import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../api";
import { colors } from "../theme";
import * as Linking from "expo-linking";
import BlueHeader from "./components/BlueHeader";

export default function DocDetailScreen() {
  const router = useRouter();
  const { name, issuer, type } = useLocalSearchParams();

  const [identifier, setIdentifier] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  // =========================================================
  // AUTO FILL USER DETAILS
  // =========================================================
  const loadUserData = async () => {
    const savedPhone = await AsyncStorage.getItem("phone");
    if (!savedPhone) return;

    setPhone(savedPhone);

    try {
      const res = await api.get(`/user/${savedPhone}`);

      if (res.data?.user) {
        setFullname(res.data.user.name || "");
        setDob(res.data.user.dob || "");
        setGender(res.data.user.gender || "");
      }
    } catch (e) {
      console.log("Error loading user info:", e);
    }
  };

  // =========================================================
  // GET DOCUMENT — SEND EXACT IDENTIFIER FORMAT
  // =========================================================
  const getDocument = async () => {
    if (!identifier.trim()) {
      Alert.alert("Error", "Please enter your Identifier Number");
      return;
    }

    if (!consent) {
      Alert.alert("Error", "Please give consent");
      return;
    }

    try {
      const certType = String(type || "").trim(); 
      const url = `/document/${phone}/${certType}/${identifier}`;

      console.log("📡 API URL:", url);

      // ⭐ Use fetch instead of axios (axios auto-encodes)
      const response = await fetch(
        "https://digi-backend-4q6k.onrender.com" + url
      );

      const res = await response.json();

      if (res?.document?.ipfs_url) {
        Linking.openURL(res.document.ipfs_url);
        return;
      }

      Alert.alert("Not Found", "Document not found or mismatched certificate type");
    } catch (err) {
      console.log("❌ Error:", err);
      Alert.alert("Error", "Unable to retrieve document");
    }
  };


  return (
    <View style={{ flex: 1 }}>
      <BlueHeader title={String(name)} subtitle="Verify & Download" />

      <ScrollView style={styles.container}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        {/* TOP BOX */}
        <View style={styles.topBox}>
          <Ionicons name="document-text-outline" size={60} color={colors.primary} />
          <Text style={styles.docName}>{name}</Text>
          <Text style={styles.issuer}>Issued By: {issuer}</Text>
        </View>

        {/* USER INFO */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={fullname} editable={false} />

        <Text style={styles.label}>Date of Birth</Text>
        <TextInput style={styles.input} value={dob} editable={false} />

        <Text style={styles.label}>Gender</Text>
        <TextInput style={styles.input} value={gender} editable={false} />

        {/* IDENTIFIER */}
        <Text style={styles.label}>Identifier Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Identifier Number"
          placeholderTextColor="#777"
          value={identifier}
          onChangeText={setIdentifier}
        />

        {/* CONSENT */}
        <TouchableOpacity
          style={styles.consentBox}
          onPress={() => setConsent(!consent)}
        >
          <Ionicons
            name={consent ? "checkbox-outline" : "square-outline"}
            size={26}
            color={colors.primary}
          />
          <Text style={styles.consentText}>
            I consent to fetch my official document from DigiLocker.
          </Text>
        </TouchableOpacity>

        {/* BUTTON */}
        <TouchableOpacity style={styles.btn} onPress={getDocument}>
          <Text style={styles.btnText}>Get Document</Text>
        </TouchableOpacity>

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18 },

  backBtn: { marginBottom: 20 },

  topBox: { alignItems: "center", marginBottom: 20 },

  docName: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 10,
  },

  issuer: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 15,
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
  },

  consentBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
  },

  consentText: {
    marginLeft: 10,
    fontSize: 14,
    flex: 1,
  },

  btn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
  },

  btnText: {
    color: "#fff",
    fontSize: 17,
    textAlign: "center",
    fontWeight: "700",
  },
});
