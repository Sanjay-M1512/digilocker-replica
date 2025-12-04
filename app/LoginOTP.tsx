import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../api";
import { colors } from "../theme";

export default function LoginOTP() {
  const router = useRouter();
  const { phone } = useLocalSearchParams(); // receives the number EXACTLY as entered
  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }

    try {
      const finalPhone = String(phone); // DO NOT MODIFY — must match Twilio

      const res = await api.post("/login/verify-otp", {
        phone: finalPhone,
        otp,
      });

      // SAVE VALUES EXACTLY AS THEY ARE
      await AsyncStorage.setItem("phone", finalPhone);
      await AsyncStorage.setItem("name", res.data.name);

      // MOVE TO HOME SCREEN
      router.replace("/(tabs)/HomeScreen");

    } catch (err: any) {
      console.log("OTP Verify Error:", err.response?.data || err);
      alert(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>OTP sent to {phone}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        placeholderTextColor="#999"
        keyboardType="numeric"
        onChangeText={setOtp}
      />

      <TouchableOpacity style={styles.btn} onPress={verifyOtp}>
        <Text style={styles.btnText}>Verify</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
        <Text style={{ textAlign: "center", color: colors.primary }}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25, paddingTop: 120 },
  title: { fontSize: 32, fontWeight: "800", color: colors.primary },
  subtitle: { marginTop: 8, fontSize: 16, color: "#555" },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 30,
    color: "#000",
  },
  btn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    marginTop: 30,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 17,
    fontWeight: "700",
  },
});
